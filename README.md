# Enterprise User Management System (MVC + RBAC)

A full-stack user authentication and administrative management portal built with **Node.js, Express.js, MongoDB (Mongoose), and EJS** using clean **MVC (Model–View–Controller) + Service Layer** architecture and **Role-Based Access Control (RBAC)**.

---

## Key Features

- **Role-Based Access Control (RBAC):** Separate user and admin authentication flows with dedicated authorization middlewares (`authMiddleware`, `adminAuthMiddleware`).
- **Secure Session Authentication:** Session management via `express-session` combined with `bcrypt` password hashing and rolling session expiration.
- **Admin Dashboard & Full CRUD:** Administrators can view, search, create, edit, block/unblock, and delete users with confirmation modals and method-override support.
- **Back-Button Cache Protection:** Custom `cacheMiddleware` (`Cache-Control: no-store`) prevents unauthorized viewing of cached protected pages after logout.
- **Centralized Error & Request Logging:** Dedicated `errorMiddleware`, `loggerMiddleware`, and custom error pages (`404`, `401 Unauthorized`, `Blocked`, `Session Expired`).

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose ODM
- **Templating & Frontend:** EJS, HTML5, CSS3, Vanilla JavaScript (Client-side validation & interactive modals)
- **Security & Utilities:** `bcrypt`, `express-session`, `method-override`, `dotenv`

---

## Project Structure

```text
├── server.js
└── src/
    ├── config/db.js              # MongoDB connection setup
    ├── controllers/              # User & Admin request handlers
    ├── services/                 # Business logic & database operations
    ├── models/userModels.js      # Mongoose User schema
    ├── routes/                   # User & Admin Express routes
    ├── middlewares/              # Auth, Admin Auth, Cache, Logger & Error handlers
    ├── public/                   # CSS stylesheets & client-side JS scripts
    └── views/                    # EJS templates (user, admin, error views)
```

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/VishnuKR-Official/UserManagementProject.git
cd UserManagementProject
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the root directory:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/user_management
SESSION_SECRET=your_session_secret_key
```

### 4. Run the application
```bash
npm start
# or for development with nodemon
npm run dev
```
