import db from "../config/db.js";

const makeSchedule = (req, res) => {
    const { BusID, routeName, departmentPoint, destination, departureTime, estimatedArrivalTime, ticketPrice, scheduleStatus } = req.body;

    if (!BusID || !routeName || !departmentPoint || !destination || !departureTime || !estimatedArrivalTime || !ticketPrice || !scheduleStatus) {
        return res.status(400).json({ message: "Please fill in all required fields" });
    }

    const query = "INSERT INTO yk_schedules (BusID, routeName, departmentPoint, destination, departureTime, estimatedArrivalTime, ticketPrice, scheduleStatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(query, [BusID, routeName, departmentPoint, destination, departureTime, estimatedArrivalTime, ticketPrice, scheduleStatus], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Failed to add schedule", error: err.message });
        }
        return res.status(201).json({ message: "Schedule added successfully", scheduleID: results.insertId });
    });
};

const getSchedules = (req, res) => {
    const query = "SELECT s.*, b.busType, b.plateNumber FROM yk_schedules s JOIN yk_buses b ON s.BusID = b.BusID";

    db.query(query, (err, results) => {
        if (err) {
            return res.status(400).json({
                message: "Failed to fetch schedules",
                error: err.message
            });
        }
        return res.status(200).json(results);
    });
};

const getScheduleById = (req, res) => {
    const { scheduleID } = req.params;
    const query = "SELECT s.*, b.busType, b.plateNumber FROM yk_schedules s JOIN yk_buses b ON s.BusID = b.BusID WHERE s.scheduleID = ?";

    db.query(query, [scheduleID], (err, results) => {
        if (err) {
            return res.status(400).json({
                message: "Failed to fetch schedule",
                error: err.message
            });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "Schedule not found" });
        }
        return res.status(200).json(results[0]);
    });
};

const updateSchedule = (req, res) => {
    const { scheduleID } = req.params;
    const { BusID, routeName, departmentPoint, destination, departureTime, estimatedArrivalTime, ticketPrice, scheduleStatus } = req.body;

    if (!BusID || !routeName || !departmentPoint || !destination || !departureTime || !estimatedArrivalTime || !ticketPrice || !scheduleStatus) {
        return res.status(400).json({ message: "Please fill in all required fields" });
    }

    const query = "UPDATE yk_schedules SET BusID = ?, routeName = ?, departmentPoint = ?, destination = ?, departureTime = ?, estimatedArrivalTime = ?, ticketPrice = ?, scheduleStatus = ? WHERE scheduleID = ?";
    db.query(query, [BusID, routeName, departmentPoint, destination, departureTime, estimatedArrivalTime, ticketPrice, scheduleStatus, scheduleID], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Failed to update schedule", error: err.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Schedule not found" });
        }
        return res.status(200).json({ message: "Schedule updated successfully" });
    });
};

const deleteSchedule = (req, res) => {
    const { scheduleID } = req.params;

    const query = "DELETE FROM yk_schedules WHERE scheduleID = ?";
    db.query(query, [scheduleID], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to delete schedule",
                error: err.message
            });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Schedule not found" });
        }
        return res.status(200).json({
            message: "Schedule deleted successfully"
        });
    });
};

export { makeSchedule, getSchedules, getScheduleById, updateSchedule, deleteSchedule };
