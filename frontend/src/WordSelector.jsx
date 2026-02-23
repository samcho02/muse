const WORDS = {
  nouns: ["coffee", "gym", "music"],
  verbs: ["running", "studying", "working"],
  adjectives: ["tired", "happy", "focused"],
};

export default function WordSelector({ userId }) {
  const sendWord = async (word) => {
    await fetch("http://localhost:5000/api/activity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, word }),
    });
  };

  return (
    <>
      {Object.entries(WORDS).map(([category, words]) => (
        <div key={category} className="word-section">
          <h3>{category}</h3>
          <div className="word-buttons">
            {words.map((word) => (
              <button
                key={word}
                className="word-button"
                onClick={() => sendWord(word)}
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
