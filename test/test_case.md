# HCMS – MERN (Hostel Complaint Management System)
## Test Cases Summary

This document lists the **manual test cases** executed for the project using:
- **Postman** for backend API testing  
- **Browser (Chrome)** for frontend UI testing  

---

## 1. Backend API Test Cases (Postman)

### 1.1 Authentication APIs

| TC ID | Scenario | Method & Endpoint | Input / Payload | Expected Result |
|-------|----------|-------------------|-----------------|-----------------|
| API-01 | Student Signup (Valid) | `POST /api/auth/signup` | `{ fullName, email, password, address }` | Returns `200/201`, success message and user object/token (in real setup) or success JSON (demo). |
| API-02 | Student Signup (Missing Fields) | `POST /api/auth/signup` | `{ email, password }` only | Returns `400` or error JSON indicating “Missing Details”. |
| API-03 | Student Login (Valid) | `POST /api/auth/login` | Registered `email` and `password` | Returns success JSON with user data and JWT token (or demo token). |
| API-04 | Student Login (Invalid Password) | `POST /api/auth/login` | Correct email, wrong password | Returns error JSON saying “Invalid credentials”. |
| API-05 | Admin Login (Email Based) | `POST /api/auth/login` | `email = "admin@hostel.com"` | Logged in as admin, frontend redirects to `/admin` dashboard. |

### 1.2 Complaint APIs

| TC ID | Scenario | Method & Endpoint | Input / Payload | Expected Result |
|-------|----------|-------------------|-----------------|-----------------|
| API-06 | Create Complaint (Valid) | `POST /api/complaint` | `{ title, category, description }` | Returns `201` with created complaint object (status: Pending). |
| API-07 | Create Complaint (Missing Fields) | `POST /api/complaint` | `{ title, description }` only | Returns `400` with message “Missing complaint fields”. |
| API-08 | Get All Complaints | `GET /api/complaint` | - | Returns array of complaints (demo data or real DB data). |
| API-09 | Get Complaint by ID | `GET /api/complaint/:id` | Valid complaint ID | Returns single complaint object or appropriate message if not found. |
| API-10 | Update Complaint Status | `PATCH /api/complaint/:id` | `{ status: "Resolved" }` | Returns updated complaint (or success JSON). |
| API-11 | Delete Complaint | `DELETE /api/complaint/:id` | Valid complaint ID | Returns success JSON indicating deletion (or demo response). |

---

## 2. Frontend Functional Test Cases

### 2.1 Authentication & Navigation

| TC ID | Scenario | Screen / Route | Steps | Expected Result |
|-------|----------|----------------|-------|-----------------|
| UI-01 | Open Landing Page | `/` | Open `http://localhost:5173/` | Landing page loads with navbar and hero section. |
| UI-02 | Navigate to Login Page | `/login` | Click “Login” in navbar or go to `/login` | Login page is displayed with email & password fields. |
| UI-03 | Navigate to Register Page | `/register` | Click “Register” | Register form is displayed with full name, email, password, address fields. |
| UI-04 | Redirect After Student Login | `/login` → `/dashboard` | Login using non-admin email | User is redirected to Student Dashboard (`/dashboard`). |
| UI-05 | Redirect After Admin Login | `/login` → `/admin` | Login using `admin@hostel.com` | User is redirected to Admin Dashboard (`/admin`). |

### 2.2 Student Dashboard & Complaint Handling

| TC ID | Scenario | Screen / Route | Steps | Expected Result |
|-------|----------|----------------|-------|-----------------|
| UI-06 | Submit New Complaint | `/dashboard` | Fill complaint form (title, category, description) and click Submit | New complaint appears in list or success message shown; API `/api/complaint` is called. |
| UI-07 | Validation on Empty Complaint Form | `/dashboard` | Try to submit with empty fields | Error/validation message shown; request is not submitted. |
| UI-08 | Display Public IP (Third-Party API) | `/dashboard` | Open dashboard | Public IP (from `https://api.ipify.org?format=json`) is fetched and displayed. |

### 2.3 Admin Dashboard

| TC ID | Scenario | Screen / Route | Steps | Expected Result |
|-------|----------|----------------|-------|-----------------|
| UI-09 | View All Complaints | `/admin` | Login as admin and open Admin Dashboard | List of all complaints is displayed in cards/table. |
| UI-10 | Mark Complaint as Resolved | `/admin` | Click “Mark as Resolved” for a complaint | Complaint status changes to “Resolved” (and optionally style changes to green). |

---

## 3. Notes

- All API tests executed using **Postman**  
- Frontend tests executed in **Chrome** using `npm run dev`  
- The current demo version may use **mock data** instead of live MongoDB Atlas writes, but the API structure and behaviour match real REST endpoints.

---


