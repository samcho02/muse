import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Log from "./pages/Log";
import Social from "./pages/Social";

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav style={{ marginBottom: "30px" }}>
          <Link to="/">Home</Link> | <Link to="/log">Log</Link> |{" "}
          <Link to="/social">Social</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/log" element={<Log />} />
          <Route path="/social" element={<Social />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
