import sqlite3
import os
import secrets
import hashlib
import hmac
import time

DB_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(DB_DIR, "bhromon.db")

def get_connection():
    os.makedirs(DB_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn

def hash_password(password: str, salt: str = None):
    if not salt:
        salt = secrets.token_hex(16)
    hashed = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt.encode('utf-8'),
        100000
    ).hex()
    return hashed, salt

def verify_password(password: str, salt: str, expected_hash: str) -> bool:
    hashed, _ = hash_password(password, salt)
    return hmac.compare_digest(hashed, expected_hash)

def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        role TEXT NOT NULL,
        name TEXT NOT NULL,
        contact TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        division TEXT DEFAULT 'Dhaka Division',
        nid TEXT,
        police_clearance TEXT,
        base_location TEXT,
        indigenous_community TEXT,
        daily_rate REAL DEFAULT 1500,
        verification_status TEXT DEFAULT 'active',
        avatar TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        role TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        expires_at TIMESTAMP
    );
    """)

    conn.commit()
    seed_default_users(conn)
    conn.close()

def seed_default_users(conn):
    cursor = conn.cursor()

    default_users = [
        {
            "role": "traveler",
            "name": "Farhan Karim",
            "contact": "+880 1711-234567",
            "password": "traveler123",
            "division": "Dhaka Division",
            "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
            "verification_status": "active"
        },
        {
            "role": "guide",
            "name": "Ripon Bawm",
            "contact": "+880 1819-897654",
            "password": "guide123",
            "base_location": "Bandarban & Ruma",
            "nid": "1989031245000089",
            "police_clearance": "BP-2024-89012",
            "indigenous_community": "Bawm Indigenous Tribe",
            "daily_rate": 1800,
            "verification_status": "verified",
            "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
        },
        {
            "role": "admin",
            "name": "Ops Commander",
            "contact": "ops@bhromonbd.gov.bd",
            "password": "admin2026",
            "division": "Dhaka Division",
            "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
            "verification_status": "verified"
        }
    ]

    for u in default_users:
        cursor.execute("SELECT id FROM users WHERE contact = ?", (u["contact"],))
        if not cursor.fetchone():
            pw_hash, salt = hash_password(u["password"])
            cursor.execute("""
            INSERT INTO users (
                role, name, contact, password_hash, salt, division,
                nid, police_clearance, base_location, indigenous_community,
                daily_rate, verification_status, avatar
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                u["role"],
                u["name"],
                u["contact"],
                pw_hash,
                salt,
                u.get("division"),
                u.get("nid"),
                u.get("police_clearance"),
                u.get("base_location"),
                u.get("indigenous_community"),
                u.get("daily_rate", 1500),
                u.get("verification_status", "active"),
                u.get("avatar")
            ))

    conn.commit()

def create_user(role, name, contact, password, division=None, nid=None, police_clearance=None, base_location=None, indigenous_community=None, daily_rate=1500, avatar=None):
    clean_contact = contact.strip()
    if not clean_contact or not password or not name:
        return False, "Name, contact (email/phone), and password are required."

    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT id FROM users WHERE contact = ?", (clean_contact,))
        if cursor.fetchone():
            return False, f"An account with contact '{clean_contact}' is already registered."

        pw_hash, salt = hash_password(password)

        if not avatar:
            if role == "traveler":
                avatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
            elif role == "guide":
                avatar = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
            else:
                avatar = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"

        status = "pending" if role == "guide" else "active"

        cursor.execute("""
        INSERT INTO users (
            role, name, contact, password_hash, salt, division,
            nid, police_clearance, base_location, indigenous_community,
            daily_rate, verification_status, avatar
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            role,
            name.strip(),
            clean_contact,
            pw_hash,
            salt,
            division,
            nid,
            police_clearance,
            base_location,
            indigenous_community,
            daily_rate,
            status,
            avatar
        ))

        user_id = cursor.lastrowid
        conn.commit()

        # Generate session token
        token = secrets.token_urlsafe(32)
        cursor.execute("INSERT INTO sessions (token, user_id, role) VALUES (?, ?, ?)", (token, user_id, role))
        conn.commit()

        user_data = {
            "id": user_id,
            "role": role,
            "name": name.strip(),
            "contact": clean_contact,
            "division": division,
            "nid": nid,
            "police_clearance": police_clearance,
            "base_location": base_location,
            "indigenous_community": indigenous_community,
            "verification_status": status,
            "avatar": avatar
        }

        return True, {"user": user_data, "token": token}

    except sqlite3.IntegrityError as e:
        return False, f"Database integrity error: {str(e)}"
    except Exception as e:
        return False, f"Unexpected error: {str(e)}"
    finally:
        conn.close()

def authenticate_user(contact, password, role=None):
    clean_contact = contact.strip()
    conn = get_connection()
    cursor = conn.cursor()

    try:
        if role:
            cursor.execute("SELECT * FROM users WHERE contact = ? AND role = ?", (clean_contact, role))
        else:
            cursor.execute("SELECT * FROM users WHERE contact = ?", (clean_contact,))

        row = cursor.fetchone()
        if not row:
            return False, None, "Account not found for this contact/role."

        if not verify_password(password, row["salt"], row["password_hash"]):
            return False, None, "Incorrect password. Please verify and try again."

        user_data = {
            "id": row["id"],
            "role": row["role"],
            "name": row["name"],
            "contact": row["contact"],
            "division": row["division"],
            "nid": row["nid"],
            "police_clearance": row["police_clearance"],
            "base_location": row["base_location"],
            "indigenous_community": row["indigenous_community"],
            "daily_rate": row["daily_rate"],
            "verification_status": row["verification_status"],
            "avatar": row["avatar"]
        }

        token = secrets.token_urlsafe(32)
        cursor.execute("INSERT INTO sessions (token, user_id, role) VALUES (?, ?, ?)", (token, row["id"], row["role"]))
        conn.commit()

        return True, user_data, token

    finally:
        conn.close()

def get_user_by_token(token):
    if not token:
        return None
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("""
        SELECT u.* FROM sessions s
        JOIN users u ON s.user_id = u.id
        WHERE s.token = ?
        """, (token,))
        row = cursor.fetchone()
        if not row:
            return None
        return {
            "id": row["id"],
            "role": row["role"],
            "name": row["name"],
            "contact": row["contact"],
            "division": row["division"],
            "nid": row["nid"],
            "police_clearance": row["police_clearance"],
            "base_location": row["base_location"],
            "indigenous_community": row["indigenous_community"],
            "daily_rate": row["daily_rate"],
            "verification_status": row["verification_status"],
            "avatar": row["avatar"]
        }
    finally:
        conn.close()

def delete_session(token):
    if not token:
        return False
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("DELETE FROM sessions WHERE token = ?", (token,))
        conn.commit()
        return True
    finally:
        conn.close()

def get_db_stats():
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("SELECT COUNT(*) as total_users FROM users")
        total_users = cursor.fetchone()["total_users"]

        cursor.execute("SELECT role, COUNT(*) as count FROM users GROUP BY role")
        by_role = {row["role"]: row["count"] for row in cursor.fetchall()}

        cursor.execute("SELECT COUNT(*) as active_sessions FROM sessions")
        active_sessions = cursor.fetchone()["active_sessions"]

        file_size = os.path.getsize(DB_PATH) if os.path.exists(DB_PATH) else 0

        return {
            "connected": True,
            "engine": "SQLite 3",
            "db_path": DB_PATH,
            "file_size_bytes": file_size,
            "total_users": total_users,
            "users_by_role": by_role,
            "active_sessions": active_sessions
        }
    except Exception as e:
        return {
            "connected": False,
            "error": str(e)
        }
    finally:
        conn.close()

def get_all_users(role=None):
    conn = get_connection()
    cursor = conn.cursor()
    try:
        if role:
            cursor.execute("SELECT id, role, name, contact, division, nid, police_clearance, base_location, verification_status, avatar, created_at FROM users WHERE role = ? ORDER BY id DESC", (role,))
        else:
            cursor.execute("SELECT id, role, name, contact, division, nid, police_clearance, base_location, verification_status, avatar, created_at FROM users ORDER BY id DESC")
        return [dict(row) for row in cursor.fetchall()]
    finally:
        conn.close()

if __name__ == "__main__":
    init_db()
    stats = get_db_stats()
    print("Database initialized successfully!")
    print("Stats:", stats)
