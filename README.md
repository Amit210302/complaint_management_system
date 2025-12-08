# HCMS – MERN (Hostel Complaint Management System)

A full-stack MERN web application designed to streamline the reporting and resolution of hostel-related complaints such as **Electrical issues**, **Plumbing problems**, **Cleaning requests**, and more.  
The system supports both **Student Users** (complaint submitters) and **Admin Users** (complaint reviewers and status updaters).

---

## 🚀 Features

### 👤 Student Module
- Register and Login securely
- Raise a complaint with category and description
- View complaint status in dashboard

### 🛠 Admin Module
- Login with admin credentials
- View all complaints submitted by students
- Update complaint status (Pending → Resolved)

### 🌍 General Features
- Built using MERN Stack
- Fully responsive UI built with Tailwind CSS
- REST API architecture
- Third-party API usage (IPify API – retrieves public IP location)
- Deployed backend-ready structure and middleware pattern

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite), Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Cloud-based) |
| Authentication | JWT Structure (Simplified) |
| Styling | Tailwind CSS |
| API Client | Fetch API |
| Version Control | Git & GitHub |

---

## 📁 Project Folder Structure

HCMS-MERN/
├── client/ # React Frontend
│ ├── src/
│ │ ├── components/
│ │ ├── context/ # useContext for Auth
│ │ ├── pages/
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── package.json
│ └── vite.config.js
│
├── server/ # Node + Express Backend
│ ├── config/ # JWT, DB config
│ ├── controllers/ # Business logic
│ ├── middleware/ # protectRoute
│ ├── models/ # Schemas using Mongoose
│ ├── routes/ # API endpoints
│ └── server.js
│
├── README.md
└── .gitignore

yaml
Copy code

---

## 🔧 Installation & Running Locally

### 🛑 Prerequisites
Install the following:
- Node.js (LTS)
- npm
- MongoDB Atlas connection (already structured in project)

---

### 🟢 Step 1 — Clone the Repository
git clone https://github.com/YOUR_USERNAME/HCMS-MERN.git
cd HCMS-MERN


---

### 🟡 Step 2 — Install Backend Packages
cd server
npm install
npm run server

yaml
Copy code
Backend runs at: `http://localhost:5000`

---

### 🔵 Step 3 — Install Frontend Packages
Open a **new terminal**
cd client
npm install
npm run dev

yaml
Copy code
Frontend runs at: `http://localhost:5173`

---

## 🔗 API Endpoints (Backend)

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/complaint` | Create complaint |
| GET | `/api/complaint` | Get all complaints |
| PATCH | `/api/complaint/:id` | Update complaint status |

> Note: Demo mode may return sample/static values in case DB access is interrupted

---

## 🎯 Planned Improvements
- Full database persistence activate for production
- Image uploads for complaint proof
- Multi-role admin/warden/technician support
- Email & push notification alerts
- Analytics and reporting dashboard

---



## 🧑‍💻 Author
Developed as part of an academic MERN project — single developer implementation.

---

## ✔ Final Notes
This project demonstrates:
- REST API architecture
- React hooks (useState, useEffect, useContext, useRef)
- Tailwind responsive UI styling
- Full-stack MERN workflow
