// BhromonBD Frontend Database & Backend API Client
// Connects UI forms and dashboards to SQLite-backed REST API endpoints

const PRIMARY_API_BASE = "/api";
const FALLBACK_API_BASE = "http://localhost:8000/api";

let activeApiBase = null;

async function resolveApiBase() {
  if (activeApiBase) return activeApiBase;

  try {
    const res = await fetch(`${PRIMARY_API_BASE}/db/status`, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    if (res.ok) {
      activeApiBase = PRIMARY_API_BASE;
      return activeApiBase;
    }
  } catch (e) {
    // If running on a different port than the backend, fall back to localhost:8000
  }

  activeApiBase = FALLBACK_API_BASE;
  return activeApiBase;
}

export function getStoredToken(role = "traveler") {
  try {
    return localStorage.getItem(`bhromon_token_${role}`);
  } catch (e) {
    return null;
  }
}

export function setStoredToken(role = "traveler", token) {
  try {
    if (token) {
      localStorage.setItem(`bhromon_token_${role}`, token);
    } else {
      localStorage.removeItem(`bhromon_token_${role}`);
    }
  } catch (e) {
    console.warn("Storage error", e);
  }
}

export function clearStoredToken(role = "traveler") {
  try {
    localStorage.removeItem(`bhromon_token_${role}`);
  } catch (e) {
    console.warn("Storage error", e);
  }
}

export const api = {
  // Check Database & Backend Status
  async getDbStatus() {
    try {
      const base = await resolveApiBase();
      const res = await fetch(`${base}/db/status`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      return { connected: false, error: e.message };
    }
  },

  // User Login against SQLite Database
  async login({ contact, password, role = "traveler" }) {
    try {
      const base = await resolveApiBase();
      const res = await fetch(`${base}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, password, role })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return {
          success: false,
          error: data.error || "Login failed. Please check your credentials."
        };
      }

      setStoredToken(role, data.token);
      return {
        success: true,
        user: data.user,
        token: data.token,
        message: data.message
      };
    } catch (e) {
      return {
        success: false,
        error: `Could not connect to database backend: ${e.message}`
      };
    }
  },

  // User Registration into SQLite Database
  async register(userData) {
    try {
      const base = await resolveApiBase();
      const res = await fetch(`${base}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return {
          success: false,
          error: data.error || "Registration failed. Please check form fields."
        };
      }

      const role = userData.role || "traveler";
      setStoredToken(role, data.token);
      return {
        success: true,
        user: data.user,
        token: data.token,
        message: data.message
      };
    } catch (e) {
      return {
        success: false,
        error: `Could not connect to database backend: ${e.message}`
      };
    }
  },

  // Verify Session Token & Get Current User
  async getMe(role = "traveler") {
    const token = getStoredToken(role);
    if (!token) return null;

    try {
      const base = await resolveApiBase();
      const res = await fetch(`${base}/auth/me`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        clearStoredToken(role);
        return null;
      }

      const data = await res.json();
      return data.success ? data.user : null;
    } catch (e) {
      console.warn("Failed to validate session token", e);
      return null;
    }
  },

  // Logout & Invalidate Session Token
  async logout(role = "traveler") {
    const token = getStoredToken(role);
    clearStoredToken(role);

    if (token) {
      try {
        const base = await resolveApiBase();
        await fetch(`${base}/auth/logout`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ token })
        });
      } catch (e) {
        // Ignored on logout
      }
    }

    return true;
  },

  // List all users from database (for Admin role)
  async getAllUsers(role = null) {
    try {
      const base = await resolveApiBase();
      const url = role ? `${base}/users?role=${role}` : `${base}/users`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data.users || [];
    } catch (e) {
      return [];
    }
  }
};
