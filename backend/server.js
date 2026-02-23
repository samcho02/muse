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

app.get("/api/graph", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));

  const nodes = [];
  const links = [];

  data.users.forEach((user) => {
    nodes.push({ id: user.id, type: "user" });
    console.log("Processing user:", user.id);

    user.activities.forEach((activity) => {
      console.log(`  Activity: ${activity}`);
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
