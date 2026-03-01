import { useContext } from "react";
import { SentenceContext } from "../context/SentenceContext";

export default function SentenceBuilder() {
  const { sentence, clearSentence, removeLastWord } =
    useContext(SentenceContext);

  return (
    <div style={{ padding: "20px", borderBottom: "2px solid #ccc" }}>
      <h2>Frase:</h2>

      <div
        style={{
          minHeight: "50px",
          fontSize: "24px",
          marginBottom: "10px",
        }}
      >
        {sentence.length === 0
          ? "Toque nas palavras abaixo..."
          : sentence.join(" ")}
      </div>

      <button onClick={removeLastWord}>Voltar</button>
      <button onClick={clearSentence} style={{ marginLeft: "10px" }}>
        Limpar
      </button>
    </div>
  );
}