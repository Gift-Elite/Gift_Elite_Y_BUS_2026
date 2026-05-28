import express from "express";
import session from "express-session";
import cors from "cors";
import db from "./config/db.js";

import auth from "./routes/authRoutes.js";
import users from "./routes/userRoutes.js";
import busRoutes from "./routes/busesRoutes.js";
import booking from "./routes/bookingRoutes.js";
import schedule from "./routes/scheduleRoutes.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "bus_booking_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 3600000 }
}));

app.use("/auth", auth);
app.use("/users", users);
app.use("/buses", busRoutes);
app.use("/bookings", booking);
app.use("/schedules", schedule);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
