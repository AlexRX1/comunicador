import { useState } from "react";
import { data } from "../data/words";
import { speak } from "../utils/speak";

export default function BuildSentence() {
  const [sentence, setSentence] = useState([]);

  const addWord = (word) => {
    setSentence([...sentence, word]);
  };

  const removeLast = () => {
    setSentence(sentence.slice(0, -1));
  };

  const clearAll = () => {
    setSentence([]);
  };

  const speakSentence = () => {
    speak(sentence.join(" "));
  };

  return (
    <div>
      <h2>Montar Frase</h2>

      <div style={{
        minHeight: "60px",
        border: "2px solid black",
        padding: "10px",
        marginBottom: "20px"
      }}>
        {sentence.join(" ")}
      </div>

      <button onClick={speakSentence}>🔊 Falar</button>
      <button onClick={removeLast}>⬅️ Remover Última</button>
      <button onClick={clearAll}>❌ Limpar</button>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {data.palavras.map((word) => (
          <button
            key={word.id}
            onClick={() => addWord(word.label)}
          >
            {word.label}
          </button>
        ))}
      </div>
    </div>
  );
}