# 📨 Saraha Clone (Node.js) — Full Backend Documentation

A complete backend implementation of a **Saraha-like anonymous messaging app** using **Node.js, Express, MongoDB**, following clean architecture, modular structure, security best‑practices, and full authentication/authorization workflows.

---

# 📁 Project Structure

```bash
src/
  config/          # env, DB connection
  database/
  modules/
    auth/
    user/
    message/
  utils/
  middlewares/
  templates/
  shared/
  app.router.js
  server.js
```

---

# 📆 Week 11 — Core Foundation

## ✔ SDLC + Trello Workflow

- Planning, analysis, design, development, testing, deployment.
- Trello used for task management (Backlog → In progress → Done).

## ✔ App Intro + Folder Structure + Environment Setup

- Express server created.
- `app.js`, `server.js`, modular routing.

## ✔ Database (MongoDB) Connection + User Model

- Mongoose connection with retry logic.
- User schema: name, username, email, password, role, status.

## ✔ Signup & Login

- Secure signup.
- Login with hashing + token generation.

## ✔ Async Handler + Global Error Handling + Success Response

- `asyncHandler` wrapper.
- Unified error structure.
- Global exception middleware.

## ✔ DB Service

- `DBService` handling CRUD operations.

## ✔ Hashing + Utilities

- bcrypt hashing.
- compare function.

## ✔ Encryption (Crypto)

- Symmetric vs Asymmetric encryption.
- Node crypto utilities.

## ✔ JWT + Asymmetric JWT

- `jsonwebtoken` + RSA private/public keys.
- Access/refresh tokens.

## ✔ Authentication Middleware

- Verifies tokens + attaches user to req.

## ✔ DOTENV

- `.env` loader for config separation.

---

# 📆 Week 12 — Authentication, Validation & Email System

## 🔹 Part 1

### ✔ Middleware Recap

- Order of middlewares.
- Application-level, router-level, error-level.

### ✔ Bearer Token + Refresh Token

- Refresh system for long‑session management.

### ✔ Signup/Login with Google

Links:

- Token verification: Google Identity → Web → Verify ID token.
- Angular social login (for frontend).
- Google Cloud Console setup.

### ✔ Email Sending (OTP / Verification)

- SMTP provider.
- HTML templates.
- **Node events** used to avoid blocking the request lifecycle.

### ✔ Authorization (Role‑based Access Control)

- "user", "admin", etc.

### ✔ GET Profile

- Uses auth middleware.

### ✔ JOI Validation + Validation Middleware

- Schemas per module.
- Reusable validator.

---

# 📆 Week 12 — Part 2 (Regex + Profile Module)

## ✔ REGEX Rules

```
Name: ^[A-Z][a-z]{1,19}\s{1}[A-Z][a-z]{1,19}$
userName: /^[a-zA-Z\u0621-\u064Aء-ئ][^#&<>"~;$^%{}?]{1,20}$/
password: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/
phoneEgypt: /^(002|\+2)?01[0125][0-9]{8}$/
email: /^[a-zA-Z]{1,}\d{0,}[a-zA-Z0-9]{1,}[@][a-z]{1,}(\.com|\.edu|\.net){1,3}$/
```

## ✔ Profile CRUD

- Update profile
- Freeze account
- Restore
- Hard delete
- Update password
- Forgot password (NanoID)
- Email on update + password reset
- Share profile (public URL)

## ✔ Logout

- Invalidate refresh token.

## ✔ Multer + Cloudinary Integration

```
cloudinary.uploader.upload(path)
cloudinary.uploader.destroy(public_id)
cloudinary.api.delete_resources([...])
cloudinary.api.delete_resources_by_prefix(path)
```

- S3 delegated for social media version.

---

# ☁ Cloudinary Free Tier Notes

- 25 credits/month.
- 1 credit = 1GB storage OR bandwidth OR 1k transformations.
- Image max size = 10MB.
- Video max size = 100MB.
- ~500 API requests/hour.
- Rolling 30-day window.

Full table:

| Limit             | Free Plan       |
| ----------------- | --------------- |
| Monthly Credits   | 25              |
| Users             | 3               |
| Storage/Bandwidth | 1GB per credit  |
| Transformations   | 1000 per credit |
| Max Image         | 10MB            |
| Max Video         | 100MB           |
| Max Dimensions    | 25MP            |
| API Rate          | ~500 req/hr     |

---

# 📆 Week 13 — Messaging System + Deployment

## ✔ Message CRUD

- Send message
- List all messages
- Delete message
- Get message by ID

## ✔ Router Options

```
caseSensitive: true,
strict: true,
```

## ✔ Third‑Party Middlewares

- CORS
- Helmet
- Morgan
- Rate limiting

## ✔ Deployment

- Node hosting providers
- AWS EC2 setup

---

# 🛠 Utilities & Code Snippets

## ✔ Validate MongoDB ObjectId

```js
export const isValidObjectId = (value, helper) => {
  return Types.ObjectId.isValid(value)
    ? true
    : helper.message("In-valid object Id G");
};
// Usage
id: joi.string().custom(isValidObjectId);
```

## ✔ NanoID vs UUID

| Feature     | uuid     | nanoid     |
| ----------- | -------- | ---------- |
| Size        | ~90KB    | ~10KB      |
| Speed       | Slow     | Fast       |
| Length      | 36 chars | 21 default |
| Crypto Safe | Yes      | Yes        |
| URL‑safe    | No       | Yes        |

➡ Use **nanoid** for short, fast, URL‑safe IDs.

---

# 🌐 CORS Example

```js
// Custom CORS Middleware
app.use(async (req, res, next) => {
  if (!whitelist.includes(req.header("origin"))) {
    return next(new Error("Not Allowed By CORS", { status: 403 }));
  }
  for (const origin of whitelist) {
    if (req.header("origin") === origin) {
      res.header("Access-Control-Allow-Origin", origin);
      break;
    }
  }
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Private-Network", "true");
  res.header("Access-Control-Allow-Methods", "*");
  next();
});
```

---

# 🔗 Email Verification Sample

```html
<a href="http://yourapp.com/auth/confirmEmail/TOKEN" target="_blank"
  >Verify Email</a
>
```

---

# 🧪 Postman Auto Save Tokens

```js
let res = pm.response.json();
pm.environment.set("ACCESS_TOKEN", res.data.credentials.access_token);
pm.environment.set("REFRESH_TOKEN", res.data.credentials.refresh_token);
```

---

# 🖥 Install Node.js 22 on Ubuntu

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

---

# 🚀 Final Notes

- Clean architecture
- Secure authentication
- Full profile & messaging system
- File uploads + cloud storage
- Ready for production scaling

If you want, I can also:
✅ Generate API documentation
✅ Generate ERD (Database Diagram)
✅ Generate full Postman collection
