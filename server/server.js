// server/server.js
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3100;

const readJSON = (filename) => {
  const filePath = path.join(__dirname, "data", filename);
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

const sendJSON = (res, data, status = 200) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  try {
    if (url === "/api/nfts/more" && method === "GET") {
      const nfts = readJSON("nfts.json");

      // Можешь ограничить количество, например 6
      const moreNFTs = nfts.slice(0, 6);

      return sendJSON(res, moreNFTs);
    }

    if (url === "/api/nft/featured" && method === "GET") {
      const nfts = readJSON("nfts.json");
      // Just pick one by title or the first item
      const featured = nfts.find((n) => n.title === "Magic Mushrooms") || nfts[0];
      return sendJSON(res, featured);
    }

    if (url === "/api/hero" && method === "GET") {
      return sendJSON(res, readJSON("hero.json"));
    }

    if (url === "/api/trending" && method === "GET") {
      return sendJSON(res, readJSON("trending.json"));
    }

    if (url.startsWith("/api/artist/") && url.includes("/nfts") && method === "GET") {
      const parts = url.split("/");
      const name = decodeURIComponent(parts[3]); // e.g., /api/artist/Animakid/nfts
      const type = new URL(req.url, `http://${req.headers.host}`).searchParams.get("type") || "created";

      const allNFTs = readJSON("nfts.json");

      return sendJSON(res, allNFTs);
    }

    if (url.startsWith("/api/nft/") && method === "GET") {
      const id = url.split("/").pop();
      const nfts = readJSON("nfts.json");
      const nft = nfts.find((n) => n.id === id || n.slug === id);
      if (!nft) return sendJSON(res, { message: "NFT not found" }, 404);
      return sendJSON(res, nft);
    }

    if (url.startsWith("/api/artist/") && method === "GET") {
      const name = decodeURIComponent(url.split("/").pop());
      const artists = readJSON("artists.json"); // create this file in /server/data/
      const artist = artists.find(
        (a) => a.name.toLowerCase() === name.toLowerCase()
      );

      if (!artist) return sendJSON(res, { message: "Artist not found" }, 404);

      return sendJSON(res, artist);
    }

    if (url === "/api/creators" && method === "GET") {
      return sendJSON(res, readJSON("artists.json"));
    }

    if (url.startsWith("/api/nfts") && method === "GET") {
      const allNFTs = readJSON("nfts.json");
      const query = new URL(req.url, `http://${req.headers.host}`);
      const search = query.searchParams.get("search")?.toLowerCase() || "";
      const type = query.searchParams.get("type") || "nfts";

      // Optional filtering logic (you can customize this)
      let filtered = allNFTs.filter(
        (nft) =>
          nft.title.toLowerCase().includes(search) ||
          nft.creator.toLowerCase().includes(search)
      );

      // Example: if "collections" tab selected, just return all NFTs too
      if (type === "collections") {
        return sendJSON(res, filtered);
      }

      // Default case: NFTs tab
      return sendJSON(res, filtered);
    }

    if (url === "/api/accounts" && method === "GET") {
      return sendJSON(res, readJSON("accounts.json"));
    }

    if (url === "/api/subscribe" && method === "POST") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        try {
          const { email } = JSON.parse(body || "{}");

          if (!email || !email.includes("@")) {
            return sendJSON(res, { message: "Invalid email" }, 400);
          }

          const filePath = path.join(__dirname, "data", "subscribers.json");

          // Create file if missing
          if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]", "utf8");

          const subscribers = JSON.parse(fs.readFileSync(filePath, "utf8"));

          // Prevent duplicate subscriptions
          if (subscribers.find((s) => s.email === email)) {
            return sendJSON(res, { message: "Already subscribed" }, 409);
          }

          const newSub = { email, date: new Date().toISOString() };
          subscribers.push(newSub);
          fs.writeFileSync(filePath, JSON.stringify(subscribers, null, 2));

          sendJSON(res, { message: "Subscribed successfully" }, 201);
        } catch (err) {
          sendJSON(res, { error: err.message }, 500);
        }
      });
      return;
    }

    if (url === "/api/accounts" && method === "POST") {
      let body = "";

      req.on("data", (chunk) => {
        body += chunk;
      });

      req.on("end", () => {
        try {
          // If no data was sent
          if (!body || body.trim().length === 0) {
            return sendJSON(res, { error: "Empty request body" }, 400);
          }

          let newAccount;
          try {
            newAccount = JSON.parse(body);
          } catch (e) {
            return sendJSON(res, { error: "Invalid JSON format" }, 400);
          }

          // Basic validation
          if (!newAccount.username || !newAccount.email || !newAccount.password) {
            return sendJSON(res, { error: "Missing required fields" }, 400);
          }

          const filePath = path.join(__dirname, "data", "accounts.json");
          const fileData = fs.readFileSync(filePath, "utf8");
          const accounts = fileData ? JSON.parse(fileData) : [];

          accounts.push(newAccount);
          fs.writeFileSync(filePath, JSON.stringify(accounts, null, 2));

          sendJSON(res, newAccount, 201);
        } catch (err) {
          console.error("❌ Error in /api/accounts:", err.message);
          sendJSON(res, { error: err.message }, 500);
        }
      });

      req.on("error", (err) => {
        console.error("❌ Request stream error:", err);
        sendJSON(res, { error: "Stream error" }, 500);
      });

      return;
    }

    // Fallback
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not Found" }));
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err.message }));
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Mock server running at http://localhost:${PORT}`);
});