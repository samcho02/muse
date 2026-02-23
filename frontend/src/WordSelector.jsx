import { useEffect, useState } from "react";

const WORDS = {
  nouns: ["coffee", "gym", "music"],
  verbs: ["running", "studying", "working"],
  adjectives: ["tired", "happy", "focused"],
};

export default function WordSelector({ userId }) {
  const [contentRecs, setContentRecs] = useState({
    nouns: [],
    verbs: [],
    adjectives: [],
  });
  // const [collabRecs, setCollabRecs] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/recommend/content/${userId}`)
      .then((res) => res.json())
      .then((data) => setContentRecs(data));

    // fetch(`http://localhost:5000/api/recommend/collaborative/${userId}`)
    //   .then((res) => res.json())
    //   .then((data) => setCollabRecs(data));
  }, [userId]);

  const sendWord = async (word) => {
    await fetch("http://localhost:5000/api/activity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, word }),
    });
  };

  return (
    <>
      <div className="word-section">
        <h3>Previously Used (By Category)</h3>

        {Object.entries(contentRecs).map(([category, words]) => (
          <div key={category} style={{ marginBottom: "12px" }}>
            <strong>{category}</strong>
            <div className="word-buttons">
              {words.length === 0 ? (
                <span style={{ fontSize: "12px", color: "#888" }}>None</span>
              ) : (
                words.map((word) => (
                  <button
                    key={word}
                    className="word-button"
                    onClick={() => sendWord(word)}
                  >
                    {word}
                  </button>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
