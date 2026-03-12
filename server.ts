import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("inquiries.db");
db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    eventType TEXT,
    budget TEXT,
    date TEXT,
    email TEXT,
    message TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/inquiry", (req, res) => {
    const { eventType, budget, date, email, message } = req.body;
    try {
      const stmt = db.prepare(
        "INSERT INTO inquiries (eventType, budget, date, email, message) VALUES (?, ?, ?, ?, ?)"
      );
      stmt.run(eventType, budget, date, email, message);
      res.status(201).json({ success: true, message: "Inquiry received" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  });

  app.get("/api/inquiries", (req, res) => {
    try {
      const rows = db.prepare("SELECT * FROM inquiries ORDER BY createdAt DESC").all();
      res.json(rows);
    } catch (error) {
      res.status(500).json({ success: false });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
