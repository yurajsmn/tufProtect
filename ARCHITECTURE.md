# Application Architecture & Deployment Overview

## 1. System Architecture
The application follows a standard **MERN-like decoupling** (React + Express + MongoDB) split into two main services:
- **Frontend (Client)**: A single-page React application built with Vite. It handles routing locally via React Router and communicates with the backend via Axios.
- **Backend (Server)**: An Express.js REST API running on Node.js. It handles user registration, authentication, token verification, and dashboard data serving.
- **Database**: MongoDB (NoSQL) used to store user credentials (hashed passwords) and profiles.

---

## 2. Token Storage and Exchange Mechanism
To secure the application, a **hybrid JWT (JSON Web Token)** authentication system is implemented:

### Authentication & Token Generation
1. **Login**: The user sends their credentials (email, password) to the backend.
2. **Access Token (Short-lived)**: The backend generates a short-lived Access Token (e.g., 15 minutes) containing the user identity. This is sent back in the **JSON response body** and stored in the frontend's **in-memory state** (local variable). It is *never* stored in LocalStorage or standard cookies to protect against Cross-Site Scripting (XSS) attacks.
3. **Refresh Token (Long-lived)**: The backend generates a long-lived Refresh Token (e.g., 7 days) and sends it back to the client as an **HTTP-only, Secure Cookie** (`refreshToken`). Because it is HTTP-only, client-side Javascript cannot access it, preventing XSS access.

### Token Exchange & API Request Flow
- **Request Interceptor**: Axios automatically intercepts outgoing requests to protected routes and appends the in-memory Access Token to the `Authorization` header (`Bearer <token>`).
- **Response Interceptor (Automatic Refresh)**:
  1. If an API request fails with a `401 Unauthorized` status (indicating the short-lived access token has expired), the response interceptor catches the error.
  2. The interceptor pauses the queue and sends a POST request to `/api/auth/refresh`.
  3. The browser automatically attaches the HTTP-only `refreshToken` cookie to this cross-domain request.
  4. The backend verifies the refresh token and returns a fresh Access Token in the JSON body.
  5. The frontend updates its in-memory access token, updates the header, and retries the original failed request seamlessly.
  6. If the refresh token is also invalid or expired, the user is logged out.

---

## 3. Deployment Platforms & Choices

| Component | Platform | Choice Rationale |
| :--- | :--- | :--- |
| **Frontend** | **Render (Static Site)** | Render's Static Site hosting is fast, free, and offers built-in SSL. It connects directly to GitHub for automatic continuous deployment (CD) on every push. |
| **Backend** | **Render (Web Service)** | Render allows painless deployment of Node.js/Express APIs. It manages HTTPS certificates automatically, supports environment variables securely, and integrates seamlessly with GitHub. |
| **Database** | **MongoDB Atlas (Shared Cluster)** | Atlas is the official fully-managed MongoDB cloud service. Its free tier (M0 cluster) is perfect for assignments and small apps, offering high availability, automatic backups, security controls, and zero server maintenance. |
