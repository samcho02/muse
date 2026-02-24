import WordSelector from "../components/WordSelector";

export default function Home() {
  const userId = "u1";

  return (
    <>
      <h1>Home</h1>
      <WordSelector userId={userId} />
    </>
  );
}
