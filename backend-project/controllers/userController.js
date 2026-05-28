import bcrypt from "bcryptjs";
import db from "../config/db.js";

export const getUsers = (req, res) => {
  db.query(
    "SELECT userID, username, userRole FROM yk_users ORDER BY userID DESC",
    (err, users) => {
      if (err) {
        return res.status(500).json({ message: "Failed to get users", error: err.message });
      }

      res.status(200).json(users);
    }
  );
};

export const getUserById = (req, res) => {
  db.query(
    "SELECT userID, username, userRole FROM yk_users WHERE userID = ?",
    [req.params.id],
    (err, users) => {
      if (err) {
        return res.status(500).json({ message: "Failed to get user", error: err.message });
      }

      if (users.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json(users[0]);
    }
  );
};

export const createUser = async (req, res) => {
  try {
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
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ message: "username already exists" });
          }

          return res.status(500).json({ message: "Failed to create user", error: err.message });
        }

        res.status(201).json({
          message: "User created successfully",
          user: { userID: result.insertId, username, userRole }
        });
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Failed to create user", error: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { username, password, userRole } = req.body;

    if (!username && !password && !userRole) {
      return res.status(400).json({ message: "Provide at least one field to update" });
    }

    const fields = [];
    const values = [];

    if (username) {
      fields.push("username = ?");
      values.push(username);
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      fields.push("password = ?");
      values.push(hashedPassword);
    }

    if (userRole) {
      if (!["Admin", "Customer"].includes(userRole)) {
        return res.status(400).json({ message: "userRole must be either Admin or Customer" });
      }
      fields.push("userRole = ?");
      values.push(userRole);
    }

    values.push(req.params.id);

    db.query(
      `UPDATE yk_users SET ${fields.join(", ")} WHERE userID = ?`,
      values,
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ message: "username already exists" });
          }

          return res.status(500).json({ message: "Failed to update user", error: err.message });
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User updated successfully" });
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Failed to update user", error: err.message });
  }
};

export const deleteUser = (req, res) => {
  db.query(
    "DELETE FROM yk_users WHERE userID = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Failed to delete user", error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json({ message: "User deleted successfully" });
    }
  );
};
