global.regionCache = {};  

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const express = require("express");
const cors = require("cors");

const USERS_FILE = path.join(__dirname, "users.json");
const JWT_SECRET = process.env.JWT_SECRET;
const PEXELS_API_KEY = process.env.PEXELS_API_KEY;

function loadUsers() {
  if (!fs.existsSync(USERS_FILE)) return {};
  return JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

const app = express();
app.use(cors());
app.use(express.json());

const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));


// ---------------------------
// REGION VIDEO ENDPOINT
// ---------------------------
app.get("/videos/region/:region", async (req, res) => {
  try {
    const region = req.params.region;

  const regionQueries = {
    "Europe": [
      "croatia",
      "france",
      "germany",
      "greece",
      "iceland",
      "italy",
      "norway",
      "portugal",
      "spain",
      "sweden",
      "switzerland",
      "turkey"
    ],

    "Asia": [
      "bali",
      "china",
      "india",
      "indonesia",
      "japan",
      "malaysia",
      "philippines",
      "singapore",
      "south korea",
      "thailand",
      "vietnam"
    ],

    "Africa": [
      "egypt",
      "ghana",
      "kenya",
      "madagascar",
      "morocco",
      "namibia",
      "seychelles",
      "south africa",
      "tanzania",
      "tunisia",
      "zanzibar"
    ],

    "North America": [
      "bahamas",
      "canada",
      "cuba",
      "dominican republic",
      "jamaica",
      "mexico",
      "miami",
      "new york",
      "puerto rico",
      "usa"
    ],

    "South America": [
      "argentina",
      "bolivia",
      "brazil",
      "chile",
      "colombia",
      "ecuador",
      "paraguay",
      "peru",
      "uruguay",
      "venezuela"
    ],

    "Oceania": [
      "australia",
      "fiji",
      "new zealand",
      "papua new guinea",
      "samoa",
      "solomon islands",
      "sydney",
      "tonga"
    ]
  };


    const queries = regionQueries[region];
    if (!queries) return res.json([]);

    let output = [];

    for (let q of queries) {
      const response = await fetch(
        `https://api.pexels.com/videos/search?query=${q}&per_page=4`,
        { headers: { Authorization: PEXELS_API_KEY } }
      );

      const data = await response.json();
      if (!data.videos) continue;

      const niceName =
        q.split(" ")
         .map(w => w.charAt(0).toUpperCase() + w.slice(1))
         .join(" ");

      data.videos.forEach(v => {
        const file = v.video_files?.find(f => f.link) || null;

        output.push({
          id: v.id,
          title: `${niceName} Scene`,
          location: niceName,
          category: region,
          url: file?.link || "",
          thumbnail: v.image || "/placeholder.jpg",
          description: `A short scene from ${niceName}, located in ${region}.`
        });
      });
    }

    // STORE REGION RESULTS IN GLOBAL CACHE
    global.regionCache[region] = output;

    res.json(output);

  } catch (err) {
    console.error("REGION ERROR:", err);
    res.status(500).json({ error: "Failed to load region videos" });
  }
});



// --------------------------------------
// SINGLE VIDEO LOOKUP 
// --------------------------------------
app.get("/video/:id", (req, res) => {
  const id = Number(req.params.id);

  let allVideos = [];

  // Add category videos (from homepage)
  if (cachedVideos) allVideos.push(...cachedVideos);

  // Add region videos (from explore clicks)
  if (global.regionCache) {
    Object.values(global.regionCache).forEach(list => {
      allVideos.push(...list);
    });
  }

  const video = allVideos.find(v => v.id === id);

  if (!video) {
    return res.status(404).json({ error: "Video not found" });
  }

  res.json(video);
});

// --------------------------------------
// USER REGISTRATION / LOGIN / AUTH
// --------------------------------------
app.post("/register", async (req, res) => {
  const { firstName, email, password } = req.body;

  if (!firstName || !email || !password)
    return res.status(400).json({ error: "All fields required" });

  const users = loadUsers();

  if (users[email])
    return res.status(400).json({ error: "User already exists" });

  const hash = await bcrypt.hash(password, 10);

  users[email] = {
    firstName,
    passwordHash: hash,
    favourites: [],
    progress: {}
  };

  saveUsers(users);
  res.json({ success: true });
});


app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const users = loadUsers();
  const user = users[email];

  if (!user)
    return res.status(400).json({ error: "Invalid email or password" });

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match)
    return res.status(400).json({ error: "Invalid email or password" });

  const token = jwt.sign(
    { email, firstName: user.firstName },
    JWT_SECRET
  );

  res.json({ token, email, firstName: user.firstName });
});


function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "Missing token" });

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded.email;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}


// --------------------------------------
// FAVOURITES
// --------------------------------------
app.get("/favourites", auth, (req, res) => {
  const users = loadUsers();
  res.json(users[req.user].favourites);
});

app.post("/favourite/toggle", auth, (req, res) => {
  const users = loadUsers();
  const user = users[req.user];
  const videoId = req.body.videoId;

  if (user.favourites.includes(videoId)) {
    user.favourites = user.favourites.filter(id => id !== videoId);
  } else {
    user.favourites.push(videoId);
  }

  saveUsers(users);
  res.json({ success: true, favourites: user.favourites });
});

app.delete("/favourite/:id", auth, (req, res) => {
  const users = loadUsers();
  const user = users[req.user];
  const videoId = Number(req.params.id);

  user.favourites = user.favourites.filter(v => v !== videoId);

  saveUsers(users);
  res.json({ success: true });
});


// --------------------------------------
// WATCH PROGRESS
// --------------------------------------
app.post("/progress", auth, (req, res) => {
  const users = loadUsers();
  const user = users[req.user];

  user.progress[req.body.videoId] = req.body.time;
  saveUsers(users);
  res.json({ success: true });
});

app.get("/progress/:id", auth, (req, res) => {
  const users = loadUsers();
  const user = users[req.user];
  res.json({ time: user.progress[req.params.id] || 0 });
});


// --------------------------------------
// SERVE FRONTEND
// --------------------------------------
app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});


app.listen(3000, () => console.log("API running on port 3000"));
