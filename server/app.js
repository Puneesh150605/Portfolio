import "dotenv/config";
import express from "express";
import cors from "cors";
import Portfolio from "./models/Portfolio.js";
import { connectDb, isDbConnected } from "./db.js";
import fs from "fs";
import path from "path";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

app.use(async (_req, _res, next) => {
  await connectDb();
  next();
});

/** In-memory fallback when MongoDB is unavailable */
const fallbackPortfolio = {
  slug: "main",
  profile: {
    name: "Puneesh Hingorani",
    headline: "Computer Science Undergraduate · Full-Stack & Web Enthusiast",
    bio: "B.Tech CSE student at Lovely Professional University. Connect MongoDB and run npm run seed for live data.",
    email: "puneeshhingorani@gmail.com",
    phone: "+91-7891408828",
    location: "Punjab, India",
    avatarInitials: "PH",
    cvUrl: "/api/cv",
  },
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/puneesh-hingorani/", icon: "linkedin" },
    { label: "GitHub", url: "https://github.com/Puneesh150605", icon: "github" },
    { label: "Email", url: "mailto:puneeshhingorani@gmail.com", icon: "mail" },
  ],
  skills: [],
  projects: [],
  education: [],
  training: [],
  certificates: [],
  extracurricular: [],
  _fallback: true,
};

app.get("/", (_req, res) => {
  res.type("html").send(
    `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Portfolio API</title></head><body style="font-family:system-ui;padding:2rem">
    <h1>Portfolio API</h1>
    <p>Try <a href="/api/health">/api/health</a> and <a href="/api/portfolio">/api/portfolio</a>.</p>
    </body></html>`
  );
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, db: isDbConnected() });
});

app.get("/api/portfolio", async (_req, res) => {
  if (!isDbConnected()) {
    return res.json(fallbackPortfolio);
  }
  try {
    const doc = await Portfolio.findOne({ slug: "main" }).lean();
    if (!doc) {
      return res.json({ ...fallbackPortfolio, _empty: true });
    }
    const { __v, ...rest } = doc;
    res.json(rest);
  } catch (e) {
    res.status(500).json({ error: "Failed to load portfolio" });
  }
});

app.patch("/api/portfolio/projects/:index", async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable" });
  const idx = Number(req.params.index);
  if (Number.isNaN(idx) || idx < 0) return res.status(400).json({ error: "Invalid index" });
  try {
    const doc = await Portfolio.findOne({ slug: "main" });
    if (!doc) return res.status(404).json({ error: "Not found" });
    if (!doc.projects[idx]) return res.status(404).json({ error: "Project not found" });
    Object.assign(doc.projects[idx], req.body);
    await doc.save();
    res.json(doc.projects[idx]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Serves your local CV PDF as an attachment so the browser downloads it.
// For Vercel, set `CV_FILE_PATH` in Project Settings to a file path available to the serverless runtime.
const CV_FILE_PATH =
  process.env.CV_FILE_PATH ||
  "C:\\Users\\PUNEESH\\AppData\\Roaming\\Cursor\\User\\workspaceStorage\\1030588738d0d72cc2fe1d370c249ef4\\pdfs\\51ad51e2-efcb-4845-a551-c78e00d588cd\\CV (2).pdf";

app.get("/api/cv", (req, res) => {
  // Prefer serving from the repo (works on Vercel after deploy).
  const distCvPath = path.resolve("client", "dist", "Puneesh-CV.pdf");
  const publicCvPath = path.resolve("client", "public", "Puneesh-CV.pdf");
  const filePath = fs.existsSync(distCvPath)
    ? distCvPath
    : fs.existsSync(publicCvPath)
      ? publicCvPath
      : CV_FILE_PATH;
  try {
    if (!filePath || !fs.existsSync(filePath)) {
      return res.status(404).json({ error: "CV file not found on server" });
    }

    const filename = path.basename(filePath);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename.replace(/"/g, "")}"`
    );

    fs.createReadStream(filePath).pipe(res);
  } catch (e) {
    res.status(500).json({ error: "Failed to serve CV" });
  }
});

export { app };
