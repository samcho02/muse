const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

const USER_DATA_FILE = "./data/users.json";
const WORDS_FILE = path.join(__dirname, "data", "words.json");

function loadWords() {
  return JSON.parse(fs.readFileSync(WORDS_FILE));
}

app.get("/api/words", (req, res) => {
  const words = loadWords();
  res.json(words);
});

// Save user activity
app.post("/api/activity", (req, res) => {
  const { userId, word } = req.body;
  const today = new Date().toISOString().split("T")[0];

  const data = JSON.parse(fs.readFileSync(USER_DATA_FILE));
  let user = data.users.find((u) => u.id === userId);

  if (!user) {
    user = { id: userId, logs: {} };
    data.users.push(user);
  }

  if (!user.logs[today]) {
    user.logs[today] = [];
  }

  if (!user.logs[today].includes(word)) {
    user.logs[today].push(word);
  }

  fs.writeFileSync(USER_DATA_FILE, JSON.stringify(data, null, 2));
  res.json({ success: true });
});

app.get("/api/log/:userId", (req, res) => {
  const userId = req.params.userId;
  const data = JSON.parse(fs.readFileSync(USER_DATA_FILE));

  const user = data.users.find((u) => u.id === userId);
  if (!user) return res.json({});

  res.json(user.logs || {});
});

app.get("/api/social/:userId", (req, res) => {
  const userId = req.params.userId;
  const today = new Date().toISOString().split("T")[0];

  const data = JSON.parse(fs.readFileSync(USER_DATA_FILE));
  const users = data.users;

  const currentUser = users.find((u) => u.id === userId);
  if (!currentUser || !currentUser.logs[today]) {
    return res.json({ nodes: [], links: [] });
  }

  const nodes = [];
  const links = [];

  const todayActivities = currentUser.logs[today];

  users.forEach((user) => {
    if (user.id === userId) return;
    if (!user.logs[today]) return;

    const intersection = todayActivities.filter((a) =>
      user.logs[today].includes(a)
    );

    if (intersection.length > 0) {
      nodes.push({ id: user.id });

      links.push({
        source: userId,
        target: user.id,
        common: intersection,
      });
    }
  });

  nodes.push({ id: userId });

  res.json({ nodes, links });
});

app.get("/api/recommend/content/:userId", (req, res) => {
  const userId = req.params.userId;

  const data = JSON.parse(fs.readFileSync(USER_DATA_FILE));
  const users = data.users;
  const currentUser = users.find((u) => u.id === userId);

  if (!currentUser || !currentUser.logs) {
    return res.json({});
  }

  const frequency = {};

  Object.values(currentUser.logs).forEach((dailyWords) => {
    dailyWords.forEach((word) => {
      frequency[word] = (frequency[word] || 0) + 1;
    });
  });

  res.json(frequency);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
