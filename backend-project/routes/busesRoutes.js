import express from "express";
import { getBuses, addBus, updateBus, getBusById, deleteBus } from "../controllers/busesController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getBuses);
router.get("/:id", getBusById);
router.post("/add", protect, admin, addBus);
router.put("/:id", protect, admin, updateBus);
router.delete("/:id", protect, admin, deleteBus);

export default router;
