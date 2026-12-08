const fs = require("fs");
const path = require("path");
const http = require("http");
const { calculateAttendance } = require("./attendance");
const { listNotes, addNote } = require("./notes_store");

const PORT = process.env.PORT || 3000;

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/") {
    const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(html);
  }

  if (req.method === "GET" && url.pathname === "/api/attendance") {
    try {
      const attended = Number(url.searchParams.get("attended"));
      const total = Number(url.searchParams.get("total"));
      return sendJson(res, 200, calculateAttendance(attended, total));
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (req.method === "GET" && url.pathname === "/api/notes") {
    return sendJson(res, 200, listNotes(url.searchParams.get("course")));
  }

  if (req.method === "POST" && url.pathname === "/api/notes") {
    try {
      const body = await readJsonBody(req);
      return sendJson(res, 201, addNote(body));
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  sendJson(res, 404, { error: "Not found" });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`VIT Survival Hub running at http://localhost:${PORT}`);
  });
}

module.exports = { server };
