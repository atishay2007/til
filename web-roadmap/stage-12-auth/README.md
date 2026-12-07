# Stage 12: Authentication Basics

Zero-dependency Node.js auth helpers practicing password storage and JWT verification:
- `password.js`: per-user random salt + `scryptSync` hashing and `timingSafeEqual` verification
- `jwt.js`: minimal HS256 JWT signing and expiration/signature verification
- `test_auth.js`: assertions for password checks, valid tokens, tampered tokens, and expired tokens

Run tests:
```bash
node test_auth.js
```
