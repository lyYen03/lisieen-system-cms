# 🤎 Lisieen System -- Enterprise Resource Planning CMS

A Modern, Secure and Scalable Content Management System\
Developed for personal brand **Lisieen (LY Monogram)**

------------------------------------------------------------------------

## 📌 Project Overview

**Lisieen System** is a Content Management System (CMS) built with a
RESTful API architecture, clearly separating Frontend and Backend.

### Objectives

-   Standardize data management processes
-   Implement enterprise-level security practices
-   Optimize administrator user experience
-   Ensure long-term scalability

The system includes:

-   **Backend:** Node.js + Express (REST API)
-   **Frontend:** React.js (Single Page Application)

------------------------------------------------------------------------

## 🎨 Design Strategy

### Design Philosophy

-   Minimalist
-   Professional
-   UX-focused
-   Clean system layout

### Brand Identity

-   Earth Tone Palette (Beige & Brown)
-   Monogram: **LY**
-   Elegant and consistent branding across the interface

------------------------------------------------------------------------

## 🏗 System Architecture

Client (React SPA)\
↓\
Axios\
↓\
Express Server (REST API)\
↓\
JWT Middleware\
↓\
MongoDB

------------------------------------------------------------------------

## 🚀 Technology Stack

### Backend

-   Node.js
-   Express
-   MongoDB
-   Mongoose
-   JWT Authentication
-   Bcrypt Password Hashing

### Frontend

-   React.js
-   React Router (Protected Routes)
-   Axios
-   React Toastify

------------------------------------------------------------------------

## 🛠 Core Features

### 1. User Management

-   Secure Login (JWT-based)
-   Create / Update / Lock / Unlock Users
-   Route Protection
-   Soft Delete Accounts

### 2. Category Management

-   Full CRUD Operations
-   SEO-friendly Slug Generator\
    Example:\
    "Điện thoại cao cấp" → "dien-thoai-cao-cap"
-   Soft Delete Data Protection

### 3. Security Layer

-   Stateless Authentication (JWT)
-   Password Hashing (Bcrypt)
-   Protected Admin Routes
-   Middleware-based Access Control

------------------------------------------------------------------------

## 📦 Installation Guide

### Backend Setup

cd Assignment_Backend\
npm install\
node server.js

Server runs at: http://localhost:5000

### Frontend Setup

cd Assignment_Frontend\
npm install\
npm run dev

Application runs at: http://localhost:5173

------------------------------------------------------------------------

## 🔐 Environment Configuration

Create a `.env` file inside the Backend folder:

PORT=5000\
MONGO_URI=your_mongodb_connection_string\
JWT_SECRET=your_secret_key

------------------------------------------------------------------------

## 👩‍💻 Author Information

Name: Lý Thị Yến\
Brand: Lisieen\
Class: DHHTTT18B\
Major: Information Systems\
University: Industrial University of Ho Chi Minh City (IUH)

------------------------------------------------------------------------

## 📜 License

This project is developed for academic purposes and personal portfolio
use.
