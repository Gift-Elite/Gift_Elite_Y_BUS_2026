import express from "express";
import { makeBooking, getBookings, getUserBookings, cancelBooking } from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/make", protect, makeBooking);
router.get("/all", protect, getBookings);
router.get("/user/:userID", protect, getUserBookings);
router.delete("/:bookingID", protect, cancelBooking);

export default router;
