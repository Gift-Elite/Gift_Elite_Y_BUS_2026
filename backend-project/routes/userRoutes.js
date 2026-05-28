import express from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getUsers);
router.get("/:id", protect, getUserById);
router.post("/", protect, admin, createUser);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, admin, deleteUser);

export default router;
