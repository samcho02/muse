const express = require("express");
const fs = require("fs");
const { computeSimilarities } = require("./graph");

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

const DATA_FILE = "./data/users.json";

// Save user activity
app.post("/api/activity", (req, res) => {
  const { userId, word } = req.body;

  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  let user = data.users.find((u) => u.id === userId);

  if (!user) {
    user = { id: userId, activities: [] };
    data.users.push(user);
  }

  if (!user.activities.includes(word)) {
    user.activities.push(word);
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json({ success: true });
});

// Get similarity results
app.get("/api/similar/:userId", (req, res) => {
  const userId = req.params.userId;
  const data = JSON.parse(fs.readFileSync(DATA_FILE));

  const results = computeSimilarities(userId, data.users);
  res.json(results);
});

app.listen(5000, () => console.log("Server running on port 5000"));

function jaccard(a, b) {
  const intersection = a.filter((x) => b.includes(x));
  const union = new Set([...a, ...b]);
  return union.size === 0 ? 0 : intersection.length / union.size;
}

app.get("/api/graph", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));

  const nodes = [];
  const links = [];

  data.users.forEach((user) => {
    nodes.push({ id: user.id, type: "user" });

    user.activities.forEach((activity) => {
      if (!nodes.find((n) => n.id === activity)) {
        nodes.push({ id: activity, type: "word" });
      }

      links.push({
        source: user.id,
        target: activity,
      });
    });
  });

  res.json({ nodes, links });
});

app.get("/api/recommend/content/:userId", (req, res) => {
  const WORDS = {
    nouns: ["coffee", "gym", "music"],
    verbs: ["running", "studying", "working"],
    adjectives: ["tired", "happy", "focused"],
  };

  const userId = req.params.userId;
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  const users = data.users;

  const currentUser = users.find((u) => u.id === userId);
  if (!currentUser) {
    return res.json({
      nouns: [],
      verbs: [],
      adjectives: [],
    });
  }

  const categorized = {
    nouns: [],
    verbs: [],
    adjectives: [],
  };

  Object.entries(WORDS).forEach(([category, wordList]) => {
    categorized[category] = wordList.filter((word) =>
      currentUser.activities.includes(word)
    );
  });

  res.json(categorized);
});

app.get("/api/recommend/collaborative/:userId", (req, res) => {
  const userId = req.params.userId;
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  const users = data.users;

  const currentUser = users.find((u) => u.id === userId);
  if (!currentUser) return res.json([]);

  const scores = {};

  users.forEach((user) => {
    if (user.id === userId) return;

    const similarity = jaccard(currentUser.activities, user.activities);

    if (similarity > 0) {
      user.activities.forEach((word) => {
        if (!currentUser.activities.includes(word)) {
          scores[word] = (scores[word] || 0) + similarity;
        }
      });
    }
  });

  const recommendations = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);

  res.json(recommendations);
});
