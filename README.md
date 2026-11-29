# Roomly — HotelPro

A hotel room booking and management web application built with React. It provides role-based dashboards for guests, hotel staff, managers, and admins to handle room reservations, front-desk operations, pricing, and analytics in INR.

## Features

- **Role-Based Authentication:** Sign in or register as a Guest, Staff, Manager, or Admin (includes one-click demo logins for testing each role).
- **Guest Booking Portal:** Filter rooms by category (`Standard`, `Deluxe`, `Suite`, `Luxury`), calculate stay costs per night in `₹`, book available rooms, and track booking history.
- **Front-Desk Staff View:** Update guest reservation statuses (`Checked-In` / `Checked-Out`) in real time.
- **Manager Controls:** Adjust nightly room rates (`+₹500` / `-₹500`) and toggle room availability (`Available`, `Occupied`, `Maintenance`).
- **Admin Dashboard:** Monitor total revenue, active bookings, room occupancy rate, and live system notifications.

## Tech Stack

- React.js (Hooks & State Management)
- JavaScript (ES6+)
- HTML5 / CSS-in-JS

## Folder Structure

```text
Roomly-hotelPro-mern/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [https://github.com/YOUR-USERNAME/Roomly-hotelPro-mern.git](https://github.com/YOUR-USERNAME/Roomly-hotelPro-mern.git)
   cd Roomly-hotelPro-mern
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

Open `http://localhost:3000` in your browser to view the app.
