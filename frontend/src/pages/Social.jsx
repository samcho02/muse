import { useEffect, useState } from "react";
import GraphView from "../components/GraphView";

export default function Social() {
  const userId = "u1";
  const [graphData, setGraphData] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/social/${userId}`)
      .then((res) => res.json())
      .then((data) => setGraphData(data));
  }, []);

  return (
    <>
      <h1>Your Today's Social Network</h1>
      <GraphView data={graphData} />
    </>
  );
}
