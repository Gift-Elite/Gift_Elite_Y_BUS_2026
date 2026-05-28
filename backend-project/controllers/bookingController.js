import db from "../config/db.js";

const makeBooking = (req, res) => {
    const { scheduleID, userID, passengerName, passengerGender, passengerPhone, seatNumber, paymentStatus } = req.body;

    if (!scheduleID || !userID || !passengerName || !passengerGender || !passengerPhone || !seatNumber || !paymentStatus) {
        return res.status(400).json({
            message: "Please fill in all booking details"
        });
    }

    const query = "INSERT INTO yk_bookings (scheduleID, userID, passengerName, passengerGender, passengerPhone, seatNumber, paymentStatus, bookingDate) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())";
    
    db.query(query, [scheduleID, userID, passengerName, passengerGender, passengerPhone, seatNumber, paymentStatus], (err, results) => {
        if (err) {
            return res.status(400).json({ message: "Failed to make booking", error: err.message });
        }
        return res.status(201).json({ message: "Booking made successfully", bookingID: results.insertId });
    });
};

const getBookings = (req, res) => {
    const query = "SELECT * FROM yk_bookings";

    db.query(query, (err, results) => {
        if (err) {
            return res.status(400).json({ message: "Failed to fetch bookings", error: err.message });
        }
        return res.status(200).json(results);
    });
};

const getUserBookings = (req, res) => {
    const { userID } = req.params;
    const query = "SELECT b.*, s.routeName, s.destination, s.departmentPoint, s.departureTime FROM yk_bookings b JOIN yk_schedules s ON b.scheduleID = s.scheduleID WHERE b.userID = ?";

    db.query(query, [userID], (err, results) => {
        if (err) {
            return res.status(400).json({ message: "Failed to fetch bookings", error: err.message });
        }
        return res.status(200).json(results);
    });
};

const cancelBooking = (req, res) => {
    const { bookingID } = req.params;
    const query = "DELETE FROM yk_bookings WHERE bookingID = ?";

    db.query(query, [bookingID], (err, results) => {
        if (err) {
            return res.status(400).json({ message: "Failed to cancel booking", error: err.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Booking not found" });
        }
        return res.status(200).json({ message: "Booking cancelled successfully" });
    });
};

export { makeBooking, getBookings, getUserBookings, cancelBooking };