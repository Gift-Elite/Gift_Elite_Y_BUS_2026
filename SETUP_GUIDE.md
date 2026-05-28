# Bus Booking System - Setup & Installation Guide

## Overview
This is a complete bus booking and management system with role-based access (Admin and Customer users). The system allows admins to manage buses, schedules, and users, while customers can browse schedules and make bookings.

## Project Structure
```
backend-project/
  ├── config/
  │   └── db.js (Database configuration)
  ├── controllers/
  │   ├── authController.js
  │   ├── busesController.js
  │   ├── scheduleController.js
  │   ├── bookingController.js
  │   └── userController.js
  ├── routes/
  │   ├── authRoutes.js
  │   ├── busesRoutes.js
  │   ├── scheduleRoutes.js
  │   ├── bookingRoutes.js
  │   └── userRoutes.js
  ├── middleware/
  │   └── authMiddleware.js
  ├── server.js
  └── package.json

front-end/
  ├── src/
  │   ├── pages/
  │   │   ├── Login.jsx
  │   │   ├── Register.jsx
  │   │   ├── AdminDashboard.jsx
  │   │   └── UserDashboard.jsx
  │   ├── App.jsx
  │   ├── App.css
  │   └── main.jsx
  ├── package.json
  └── vite.config.js
```

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server running
- npm or yarn package manager

## Backend Setup

### Step 1: Database Setup
1. Create MySQL database by running the updated schema:
```bash
cd backend-project
mysql -u root -p < schema_updated.sql
```

Enter your MySQL password when prompted. This creates:
- `y_bus_booking` database
- `yk_buses` table
- `yk_schedules` table
- `yk_users` table
- `yk_bookings` table

### Step 2: Update Database Configuration
Edit `config/db.js` and update the connection credentials if needed:
```javascript
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "your_password",
    database: "y_bus_booking"
})
```

### Step 3: Install Backend Dependencies
```bash
cd backend-project
npm install
```

### Step 4: Replace Old Files with Fixed Versions
Execute these commands to replace the old files:
```bash
move /Y server_new.js server.js
move /Y controllers\authController_new.js controllers\authController.js
move /Y controllers\userController_new.js controllers\userController.js
move /Y controllers\scheduleController_new.js controllers\scheduleController.js
move /Y routes\authRoutes_new.js routes\authRoutes.js
move /Y routes\userRoutes_new.js routes\userRoutes.js
move /Y routes\bookingRoutes_new.js routes\bookingRoutes.js
move /Y routes\busesRoutes_new.js routes\busesRoutes.js
move /Y routes\scheduleRoutes_new.js routes\scheduleRoutes.js
move /Y middleware\authMiddleware_new.js middleware\authMiddleware.js
move /Y package_updated.json package.json
```

### Step 5: Start Backend Server
```bash
npm run dev
```
The server will run on `http://localhost:3000`

## Frontend Setup

### Step 1: Install Frontend Dependencies
```bash
cd front-end
npm install
```

### Step 2: Replace App Files
```bash
move /Y src\App_new.css src\App.css
```

### Step 3: Start Frontend Development Server
```bash
npm run dev
```
The app will run on `http://localhost:5173`

## Features

### For Admin Users
- **Bus Management**: Add, update, and delete buses
- **Schedule Management**: Create and manage bus schedules
- **User Management**: View and delete user accounts
- **Dashboard**: Overview of all system resources

### For Customer Users
- **Browse Schedules**: View all available bus schedules
- **Make Bookings**: Book seats on available buses
- **View Bookings**: See all personal bookings
- **Cancel Bookings**: Cancel existing bookings

## Key Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user info

### Buses (Admin only)
- `GET /buses` - Get all buses
- `GET /buses/:id` - Get specific bus
- `POST /buses/add` - Add new bus
- `PUT /buses/:id` - Update bus
- `DELETE /buses/:id` - Delete bus

### Schedules (Admin only)
- `GET /schedules` - Get all schedules
- `GET /schedules/:scheduleID` - Get specific schedule
- `POST /schedules/add` - Create schedule
- `PUT /schedules/:scheduleID` - Update schedule
- `DELETE /schedules/:scheduleID` - Delete schedule

### Bookings
- `POST /bookings/make` - Make booking (Customer)
- `GET /bookings/all` - Get all bookings (Admin)
- `GET /bookings/user/:userID` - Get user bookings
- `DELETE /bookings/:bookingID` - Cancel booking

### Users (Admin only)
- `GET /users` - Get all users
- `GET /users/:id` - Get specific user
- `POST /users` - Create user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

## Testing the Application

### Admin Account
1. Go to `http://localhost:5173/register`
2. Create account with role "Admin"
3. Login with admin credentials
4. You'll see admin dashboard with Bus, Schedule, and User management

### Customer Account
1. Create account with role "Customer"
2. Login with customer credentials
3. You'll see user dashboard with schedule browsing and booking options

## Important Notes

### Fixed Issues
1. ✅ Fixed typo: `sceduleID` → `scheduleID` in bookings table
2. ✅ Fixed table names: `yk_booking` → `yk_bookings`
3. ✅ Fixed CORS URL: `http://localhost/5173` → `http://localhost:5173`
4. ✅ Added session management with express-session
5. ✅ Added proper authentication middleware
6. ✅ Fixed variable name conflicts in controllers
7. ✅ Added proper response handling in all endpoints
8. ✅ Added role-based access control
9. ✅ Added userRole to session for authentication checks

### Technology Stack
- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Frontend**: React + Vite
- **Styling**: CSS (with Tailwind classes)
- **HTTP Client**: Axios
- **Authentication**: bcrypt + express-session
- **Routing**: React Router v7

## Troubleshooting

### Database Connection Error
- Ensure MySQL server is running
- Check credentials in `config/db.js`
- Verify database name is `y_bus_booking`

### CORS Errors
- Verify backend is running on port 3000
- Check frontend is running on port 5173
- Clear browser cache and try again

### Session Issues
- Clear cookies/localStorage in browser
- Ensure `withCredentials: true` is set in axios calls
- Restart both backend and frontend

### Build Issues
- Delete `node_modules` and run `npm install` again
- Clear npm cache: `npm cache clean --force`

## Future Enhancements
- Add payment gateway integration
- Implement seat selection UI
- Add email notifications
- Implement ratings and reviews
- Add driver management
- Implement real-time seat availability
- Add mobile app version
