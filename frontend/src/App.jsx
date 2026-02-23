import WordSelector from "./WordSelector";
import SimilarUsers from "./SimilarUsers";

function App() {
  const userId = "u1"; // normally from auth

  return (
    <div>
      <h1>Activity Matcher</h1>
      <WordSelector userId={userId} />
      <SimilarUsers userId={userId} />
    </div>
  );
}

export default App;
