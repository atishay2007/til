# Stage 13: Full-Stack VIT Survival Hub

Zero-dependency full-stack mini-app combining a frontend UI with a Node.js HTTP API:
- `attendance.js`: 75% attendance calculator (safe bunk count vs classes needed to recover)
- `notes_store.js`: shared course notes and rating store
- `server.js`: HTTP server for `/`, `/api/attendance`, and `/api/notes`
- `index.html`: frontend client for checking attendance and browsing notes
- `test_hub.js`: unit tests for attendance math and notes filtering

Run tests or start the server:
```bash
node test_hub.js
node server.js
```
