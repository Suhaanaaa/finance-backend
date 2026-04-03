# Finance Backend - Role Based Access Control

## Project Overview
This is a backend for a Finance Dashboard System with proper user roles and access control, built for Zorvyn FinTech Internship Assignment.

## Features Implemented

### 1. User & Role Management
- User registration and login with JWT
- Roles: `viewer`, `analyst`, `admin`
- Password hashing using bcryptjs

### 2. Financial Records Management
- Full CRUD operations (Create, Read, Update, Delete)
- Filtering by type, category, date range
- Each record linked to the logged-in user

### 3. Dashboard Summary
- Total Income
- Total Expense  
- Net Balance
- Category-wise totals

### 4. Access Control (Most Important)
- Protected routes using middleware
- Role-based authorization:
  - **Viewer**: Can only view records and dashboard
  - **Analyst**: Can view + create/update records
  - **Admin**: Full access (create, update, delete)

## Tech Stack
- Node.js + Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password security
- CORS enabled

## API Endpoints

**Auth Routes:**
- `POST /api/auth/register`
- `POST /api/auth/login`

**Records Routes:**
- `POST /api/records` (Analyst + Admin)
- `GET /api/records` (All roles)
- `GET /api/records/:id` (All roles)
- `PUT /api/records/:id` (Analyst + Admin)
- `DELETE /api/records/:id` (Admin only)

**Dashboard:**
- `GET /api/dashboard/summary` (All authenticated users)

## Setup Instructions

1. Clone / Open the project
2. Run `npm install`
3. Create `.env` file in root with: