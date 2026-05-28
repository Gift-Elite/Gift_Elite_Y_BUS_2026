import bcrypt from "bcryptjs";
import db from "../config/db.js";

export const register = async (req, res) => {
  const { username, password, userRole } = req.body;

  if (!username || !password || !userRole) {
    return res.status(400).json({ message: "username, password and userRole are required" });
  }

  if (!["Admin", "Customer"].includes(userRole)) {
    return res.status(400).json({ message: "userRole must be either Admin or Customer" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO yk_users (username, password, userRole) VALUES (?, ?, ?)",
    [username, hashedPassword, userRole],
    (err) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json({ message: "username already exists" });
        }

        return res.status(500).json({ message: "Registration failed", error: err.message });
      }

      res.status(201).json({ message: "Registered successfully" });
    }
  );
};

export const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "username and password are required" });
  }

  db.query(
    "SELECT * FROM yk_users WHERE username = ?",
    [username],
    async (err, data) => {
      if (err) {
        return res.status(500).json({ message: "Login failed", error: err.message });
      }

      if (data.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const user = data[0];
      const validPassword = await bcrypt.compare(password, user.password);

      if (!validPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      req.session.user = {
        userID: user.userID,
        username: user.username,
        userRole: user.userRole
      };

      res.status(200).json({
        message: "Login successful",
        user: {
          userID: user.userID,
          username: user.username,
          userRole: user.userRole
        }
      });
    }
  );
};

export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }
    res.status(200).json({ message: "Logged out successfully" });
  });
};

export const getCurrentUser = (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Not logged in" });
  }
  res.status(200).json({ user: req.session.user });
};
