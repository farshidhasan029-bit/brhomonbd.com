#!/usr/bin/env python3
"""
BhromonBD Unified Server Runner
Direct wrapper around app_server.py.
Allows running with: python3 server.py [port]
"""

import os
import sys
import app_server

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    app_server.run_server(port)
