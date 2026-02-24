import { useEffect, useMemo, useState } from "react";

export default function WordSelector({ userId }) {
  const [words, setWords] = useState({});
  const [wordWeights, setWordWeights] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch word bank
  useEffect(() => {
    fetch("http://localhost:5000/api/words")
      .then((res) => res.json())
      .then((data) => setWords(data));
  }, []);

  // Fetch frequency weights
  useEffect(() => {
    if (!userId) return;

    fetch(`http://localhost:5000/api/recommend/content/${userId}`)
      .then((res) => res.json())
      .then((data) => setWordWeights(data));
  }, [userId]);

  // 🔹 Combine categories into single weighted list
  const sortedWords = useMemo(() => {
    const allWords = Object.values(words).flat();

    return allWords
      .map((word) => ({
        word,
        weight: wordWeights[word] || 0,
      }))
      .sort((a, b) => b.weight - a.weight);
  }, [words, wordWeights]);

  const currentWord = sortedWords[currentIndex];

  const sendWord = async (word) => {
    await fetch("http://localhost:5000/api/activity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, word }),
    });
  };

  const handleChoose = async () => {
    if (!currentWord) return;
    await sendWord(currentWord.word);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleSkip = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  if (!currentWord) {
    return (
      <div className="flashcard-container">
        <div className="flashcard">No more words</div>
      </div>
    );
  }

  return (
    <div className="flashcard-container">
      <div className="flashcard">
        <h2>{currentWord.word}</h2>

        <div className="flashcard-actions">
          <button className="choose-btn" onClick={handleChoose}>
            Choose
          </button>

          <button className="skip-btn" onClick={handleSkip}>
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
