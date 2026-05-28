CREATE DATABASE IF NOT EXISTS y_bus_booking;

USE y_bus_booking;

CREATE TABLE IF NOT EXISTS yk_buses(
    BusID INT AUTO_INCREMENT PRIMARY KEY,
    plateNumber VARCHAR(50) NOT NULL UNIQUE,
    totalSeats INT NOT NULL,
    busType VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS yk_schedules(
    scheduleID INT AUTO_INCREMENT PRIMARY KEY,
    BusID INT NOT NULL,
    routeName VARCHAR(255),
    departmentPoint VARCHAR(255),
    destination VARCHAR(255),
    departureTime VARCHAR(255),
    estimatedArrivalTime VARCHAR(255),
    ticketPrice INT NOT NULL,
    scheduleStatus ENUM("Active", "Inactive") DEFAULT "Active",
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (BusID) REFERENCES yk_buses(BusID)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS yk_users (
    userID INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    userRole ENUM("Admin", "Customer") DEFAULT "Customer",
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS yk_bookings (
    bookingID INT AUTO_INCREMENT PRIMARY KEY,
    scheduleID INT NOT NULL,
    userID INT NOT NULL,
    passengerName VARCHAR(255) NOT NULL,
    passengerGender VARCHAR(50),
    passengerPhone VARCHAR(20),
    seatNumber INT NOT NULL,
    paymentStatus ENUM("PAID", "NOT PAID") DEFAULT "NOT PAID",
    bookingDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (scheduleID) REFERENCES yk_schedules(scheduleID) ON DELETE CASCADE,
    FOREIGN KEY (userID) REFERENCES yk_users(userID) ON DELETE CASCADE
);
