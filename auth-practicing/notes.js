// ===============================
//* AUTHENTICATION - NOTES
// ===============================

// ===============================
//? What is Authentication?
// ===============================
/**
 * Authentication is the process of verifying who a user is.
 * Example: Checking if an email + password belong to a real user.
 *
 * Authentication vs Authorization
 * Authentication = Who are you?
 * Authorization = What are you allowed to do?
 *
 * Common Authentication Methods:
 * 1. Email & Password (most common)
 * 2. OAuth (Google, Facebook, GitHub login)
 * 3. JWT (JSON Web Tokens)
 * 4. Sessions & Cookies
 * 5. MFA (Multi-Factor Authentication)
 */

// ===============================
//? What should you build in auth?
// ===============================

/**
 * 1. Register (Sign Up)
 *  - Take user data (email, password, name)
 *  - Hash password
 *  - Save in database
 *
 * 2. Login (Sign In)
 *  - Verify email exists
 *  - Compare password hash
 *  - Generate token (JWT or session)
 *
 * 3. Protected Routes
 *  - Middleware checks if token exists
 *  - Verifies token validity
 *  - Attaches user info to request object
 *
 * 4. Logout
 *  - For JWT: remove token on client
 *  - For sessions: destroy session
 */

// ===============================
//? JWT Authentication Flow
// ===============================

/**
 * 1. User logs in
 * 2. Server validates credentials
 * 3. Server creates JWT token
 * 4. Token sent to client
 * 5. Client sends token in headers:
 *      Authorization: Bearer <token>
 * 6. Middleware verifies token
 * 7. User can access protected routes
 */

// ===============================
//? Password Security
// ===============================

// - Always hash passwords (bcrypt/argon2/PBKDF2)
// - Never store plain text passwords
// - Add salt rounds for stronger security

// ===============================
//? Typical Files in Auth Module
// ===============================

// auth.controller.ts  -> handles requests
// auth.service.ts     -> business logic
// auth.routes.ts      -> routes definition
// auth.middleware.ts  -> token validation
// auth.validation.ts  -> input validation
// generateToken.ts    -> JWT logic
// passwordHashing.ts  -> hashing logic

// ===============================
//? What to implement first?
// ===============================

// Start with:
// 1. Register
// 2. Login
// 3. JWT token generation
// 4. Auth middleware

// Then later add:
// - Refresh tokens
// - Role-based access control
// - Social logins (Google, GitHub)
