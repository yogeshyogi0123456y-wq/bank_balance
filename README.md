# Kodbank - Stateless Banking Web Application

Kodbank is a full-stack banking application built with a modern tech stack following a Stateless Authentication Architecture using JWT and Aiven MySQL database.

## Original Prompt

Build a full-stack banking web application named Kodbank following a Stateless Authentication Architecture using JWT and Aiven MySQL database.

The application must strictly follow this flow:
Frontend → Backend → Database → JWT Generation → Token Verification → Response

### 🏗️ ARCHITECTURE (Stateless Protocol)
- Application must be stateless
- No server session storage
- Every protected request must include JWT
- Backend must validate JWT before processing

### 🗄️ DATABASE (Aiven MySQL)
Two tables: `KodUser` and `UserToken`.
- **KodUser**: uid, username, email, password (hashed), balance (default 100000), phone, role (Customer).
- **UserToken**: tid, token (JWT), uid, expiry.

### 🔐 CORE MODULES
- **Registration**: Secure signup with password hashing.
- **Login**: JWT generation and cookie-based storage.
- **Dashboard**: "Check Balance" feature with confetti animations.
- **Security**: JWT verification on all protected routes.

## Live Deployment
[https://bank-six-saable.vercel.app](https://bank-six-saable.vercel.app)

## Tech Stack
- **Backend**: Node.js, Express, JWT, BcryptJS, MySQL2
- **Frontend**: HTML5, Vanilla CSS, JavaScript, Canvas-Confetti
- **Database**: Aiven MySQL
- **Hosting**: Vercel (Serverless Functions)

## How to Run Locally
1. Clone the repository.
2. Navigate to `/api` and run `npm install`.
3. Create a `.env` file in `/api` with your Aiven MySQL credentials.
4. Run `node index.js` to start the backend.
5. Open `/frontend/index.html` in your browser.
