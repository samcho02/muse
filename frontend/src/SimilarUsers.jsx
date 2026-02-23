import { useEffect, useState } from "react";

export default function SimilarUsers({ userId }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/similar/${userId}`)
      .then((res) => res.json())
      .then((data) => setResults(data));
  }, [userId]);

  return (
    <div className="similar-section">
      <h2>Similar Users</h2>
      {results.length === 0 && <p>No similar users found.</p>}
      {results.map((user) => (
        <div key={user.userId} className="user-card">
          <div className="user-id">User: {user.userId}</div>
          <div className="similarity-score">
            Similarity: {user.similarity.toFixed(2)}
          </div>
          <div className="common-activities">
            Common:{" "}
            {user.commonActivities.length > 0
              ? user.commonActivities.join(", ")
              : "None"}
          </div>
        </div>
      ))}
    </div>
  );
}
