import { useEffect, useState } from "react";

export default function Log() {
  const userId = "u1";
  const [logs, setLogs] = useState({});

  useEffect(() => {
    fetch(`http://localhost:5000/api/log/${userId}`)
      .then((res) => res.json())
      .then((data) => setLogs(data));
  }, []);

  return (
    <>
      <h1>Activity Log</h1>
      {Object.entries(logs).map(([date, activities]) => (
        <div key={date} className="user-card">
          <strong>{date}</strong>
          <div>{activities.join(", ")}</div>
        </div>
      ))}
    </>
  );
}
