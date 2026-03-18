import express from "express";
import { createServer as createViteServer } from "vite";
import path, { dirname, join } from "path";
import axios from "axios";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, ".env") });

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
console.log("TMDB_API_KEY loaded:", TMDB_API_KEY ? `${TMDB_API_KEY.slice(0, 6)}...` : "NOT FOUND");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // TMDB Proxy Routes
  app.get("/api/tmdb/*path", async (req, res) => {
    try {
      const endpoint = (req.params as any).path;
      if (!TMDB_API_KEY) {
        return res.status(401).json({ 
          error: "TMDB_API_KEY is missing. Please set it in your environment variables." 
        });
      }

      const url = new URL(`${TMDB_BASE_URL}/${endpoint}`);
      url.searchParams.set("api_key", TMDB_API_KEY);
      console.log("Calling TMDB URL:", url.toString().replace(TMDB_API_KEY, "***"));
      
      Object.entries(req.query).forEach(([key, value]) => {
        if (typeof value === 'string') {
          url.searchParams.set(key, value);
        }
      });
      
      const response = await axios.get(url.toString());
      res.json(response.data);
    } catch (error: any) {
      console.error("TMDB Proxy Error:", error.message, error.response?.status, JSON.stringify(error.response?.data), error.code, error.cause);
      const status = error.response?.status || 500;
      const message = error.response?.data?.status_message || error.message;
      res.status(status).json({ error: message });
    }
  });

  // Download Proxy Route
  app.get("/api/download", async (req, res) => {
    try {
      const imageUrl = req.query.url as string;
      if (!imageUrl) {
        return res.status(400).json({ error: "URL is required" });
      }

      const response = await axios.get(imageUrl, {
        responseType: 'arraybuffer',
        headers: {
          'Referer': 'https://www.themoviedb.org/',
        }
      });

      const contentType = response.headers['content-type'] || 'image/jpeg';
      const filename = path.basename(new URL(imageUrl).pathname) || 'wallpaper.jpg';

      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.send(Buffer.from(response.data));
    } catch (error: any) {
      console.error("Download Proxy Error:", error.message);
      res.status(error.response?.status || 500).json({ error: error.message });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
