import { useEffect, useState } from "react";
import WordSelector from "./WordSelector";
import SimilarUsers from "./SimilarUsers";
import GraphView from "./GraphView";

function App() {
  const userId = "u1";
  const [graphData, setGraphData] = useState(null);

  const loadGraph = () => {
    fetch("http://localhost:5000/api/graph")
      .then((res) => res.json())
      .then((data) => setGraphData(data));
  };

  useEffect(() => {
    loadGraph();
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">Activity Matcher</h1>
      <WordSelector userId={userId} />
      <SimilarUsers userId={userId} />
      <GraphView data={graphData} />
    </div>
  );
}

export default App;
