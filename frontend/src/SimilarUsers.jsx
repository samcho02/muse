import { useEffect, useState } from "react";

export default function SimilarUsers({ userId }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/similar/${userId}`)
      .then((res) => res.json())
      .then((data) => setResults(data));
  }, [userId]);

  return (
    <div>
      <h2>Similar Users</h2>
      {results.map((user) => (
        <div key={user.userId}>
          <p>User: {user.userId}</p>
          <p>Similarity: {user.similarity.toFixed(2)}</p>
          <p>Common: {user.commonActivities.join(", ") || "None"}</p>
        </div>
      ))}
    </div>
  );
}
