import db from "../config/db.js";

const getBuses = (req, res) => {
    const query = "SELECT * FROM yk_buses";

    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Failed to fetch buses", error: err.message });
        }
        return res.status(200).json(results);
    });
};

const addBus = (req, res) => {
    const { plateNumber, totalSeats, busType } = req.body;

    if (!plateNumber || !totalSeats || !busType) {
        return res.status(400).json({ message: "Please provide all required data" });
    }

    const query = "INSERT INTO yk_buses (plateNumber, totalSeats, busType) VALUES (?, ?, ?)";
    db.query(query, [plateNumber, totalSeats, busType], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to add bus",
                error: err.message
            });
        }
        return res.status(201).json({ message: "Bus added successfully", busID: results.insertId });
    });
};

const updateBus = (req, res) => {
    const busId = req.params.id;
    const { plateNumber, totalSeats, busType } = req.body;

    if (!plateNumber || !totalSeats || !busType) {
        return res.status(400).json({ message: "Please provide all required data" });
    }

    const query = "UPDATE yk_buses SET plateNumber = ?, totalSeats = ?, busType = ? WHERE BusID = ?";
    db.query(query, [plateNumber, totalSeats, busType, busId], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to update bus",
                error: err.message
            });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Bus not found" });
        }
        return res.status(200).json({ message: "Bus updated successfully" });
    });
};

const getBusById = (req, res) => {
    const busId = req.params.id;
    const query = "SELECT * FROM yk_buses WHERE BusID = ?";
    db.query(query, [busId], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to fetch bus",
                error: err.message
            });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "Bus not found" });
        }
        return res.status(200).json(results[0]);
    });
};

const deleteBus = (req, res) => {
    const busId = req.params.id;
    const query = "DELETE FROM yk_buses WHERE BusID = ?";
    db.query(query, [busId], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Failed to delete bus",
                error: err.message
            });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Bus not found" });
        }
        return res.status(200).json({ message: "Bus deleted successfully" });
    });
};

export { getBuses, addBus, updateBus, getBusById, deleteBus };