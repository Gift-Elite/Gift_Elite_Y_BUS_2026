import express from "express";
import { makeSchedule, getSchedules, getScheduleById, updateSchedule, deleteSchedule } from "../controllers/scheduleController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getSchedules);
router.get("/:scheduleID", getScheduleById);
router.post("/add", protect, admin, makeSchedule);
router.put("/:scheduleID", protect, admin, updateSchedule);
router.delete("/:scheduleID", protect, admin, deleteSchedule);

export default router;
