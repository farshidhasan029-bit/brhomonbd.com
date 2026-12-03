#!/usr/bin/env python3
"""
BhromonBD Unified Application Server
Combines SQLite-backed REST API for Authentication and User Profiles
with high-performance static file serving (HTML, JS ES Modules, CSS).
"""

import http.server
import socketserver
import json
import urllib.parse
import os
import sys
import mimetypes

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SERVER_DIR = os.path.join(BASE_DIR, "server")
if SERVER_DIR not in sys.path:
    sys.path.insert(0, SERVER_DIR)

from server.db import (
    init_db,
    authenticate_user,
    create_user,
    get_user_by_token,
    delete_session,
    get_db_stats,
    get_all_users
)

# Ensure proper MIME types for modern ES modules
mimetypes.init()
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("image/svg+xml", ".svg")

class BhromonServerHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def guess_type(self, path):
        clean_path = path.split("?")[0].lower()
        if clean_path.endswith(".js"):
            return "application/javascript"
        if clean_path.endswith(".css"):
            return "text/css"
        if clean_path.endswith(".json"):
            return "application/json"
        if clean_path.endswith(".svg"):
            return "image/svg+xml"
        return super().guess_type(path)

    def end_headers(self):
        # Enable CORS for decoupled or cross-port testing
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        # Prevent browser caching of development static assets (ES Modules, HTML, CSS)
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def send_json(self, status_code, data):
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def extract_bearer_token(self):
        auth_header = self.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            return auth_header[7:].strip()
        return None

    def read_json_body(self):
        try:
            content_length = int(self.headers.get("Content-Length", 0))
            if content_length > 0:
                raw = self.rfile.read(content_length).decode("utf-8")
                return json.loads(raw)
        except Exception:
            pass
        return {}

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path.rstrip("/")

        # API: Database & Health Status
        if path in ("/api/db/status", "/api/health"):
            stats = get_db_stats()
            self.send_json(200, {
                "success": True,
                "ok": True,
                "stats": stats,
                **stats
            })
            return

        # API: Current Authenticated User (Session Validate)
        if path == "/api/auth/me":
            token = self.extract_bearer_token()
            if not token:
                query = urllib.parse.parse_qs(parsed.query)
                token = query.get("token", [None])[0]

            user = get_user_by_token(token)
            if user:
                self.send_json(200, {"success": True, "ok": True, "user": user})
            else:
                self.send_json(401, {"success": False, "ok": False, "error": "Invalid or expired session token."})
            return

        # API: List Users (for Admin / System view)
        if path == "/api/users":
            query = urllib.parse.parse_qs(parsed.query)
            role = query.get("role", [None])[0]
            users = get_all_users(role)
            self.send_json(200, {"success": True, "users": users, "total": len(users)})
            return

        # If requesting an unknown /api endpoint, return 404 JSON
        if path.startswith("/api"):
            self.send_json(404, {"success": False, "error": f"API endpoint '{path}' not found."})
            return

        # Otherwise, fall back to serving static files (index.html, js, css, etc.)
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path.rstrip("/")
        body = self.read_json_body()

        # API: User Login
        if path == "/api/auth/login":
            contact = body.get("contact", "")
            password = body.get("password", "")
            role = body.get("role", None)

            if not contact or not password:
                self.send_json(400, {
                    "success": False,
                    "error": "Contact (phone or email) and password are required."
                })
                return

            ok, user, result = authenticate_user(contact, password, role)
            if ok:
                self.send_json(200, {
                    "success": True,
                    "ok": True,
                    "message": "Login successful.",
                    "user": user,
                    "token": result
                })
            else:
                self.send_json(401, {
                    "success": False,
                    "ok": False,
                    "error": result
                })
            return

        # API: User Registration
        if path == "/api/auth/register":
            role = body.get("role", "traveler")
            name = body.get("name", "")
            contact = body.get("contact", "")
            password = body.get("password", "")
            division = body.get("division", "Dhaka Division")
            nid = body.get("nid", None)
            police_clearance = body.get("police_clearance", None)
            base_location = body.get("base_location", None)
            indigenous_community = body.get("indigenous_community", None)
            daily_rate = body.get("daily_rate", 1500)

            ok, result = create_user(
                role=role,
                name=name,
                contact=contact,
                password=password,
                division=division,
                nid=nid,
                police_clearance=police_clearance,
                base_location=base_location,
                indigenous_community=indigenous_community,
                daily_rate=daily_rate
            )

            if ok:
                self.send_json(201, {
                    "success": True,
                    "ok": True,
                    "message": "Registration completed successfully.",
                    "user": result["user"],
                    "token": result["token"]
                })
            else:
                self.send_json(400, {
                    "success": False,
                    "ok": False,
                    "error": result
                })
            return

        # API: Logout
        if path == "/api/auth/logout":
            token = self.extract_bearer_token() or body.get("token")
            if token:
                delete_session(token)
            self.send_json(200, {
                "success": True,
                "ok": True,
                "message": "Session invalidated."
            })
            return

        # Unknown POST route
        self.send_json(404, {
            "success": False,
            "error": f"API endpoint '{path}' does not support POST."
        })

def run_server(port=8000):
    init_db()
    stats = get_db_stats()

    handler = BhromonServerHandler
    socketserver.ThreadingTCPServer.allow_reuse_address = True

    try:
        with socketserver.ThreadingTCPServer(("", port), handler) as httpd:
            print(f"============================================================")
            print(f" 🇧🇩 BhromonBD Unified Server & Database Active")
            print(f" • Web App & API: http://localhost:{port}")
            print(f" • SQLite Database: {stats.get('db_path')}")
            print(f" • Pre-seeded Users in DB: {stats.get('total_users')}")
            print(f"============================================================")
            httpd.serve_forever()
    except OSError as e:
        print(f"Error binding to port {port}: {e}")
        sys.exit(1)

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    run_server(port)
