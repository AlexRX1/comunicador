import { useState } from "react";
import Tabs from "./components/Tabs";
import WordGrid from "./components/WordGrid";
import { words } from "./data/words";

function App() {
  const [sentence, setSentence] = useState("");

  const addWord = (word) => {
    setSentence((prev) => prev + " " + word);
  };

  const clearSentence = () => {
    setSentence("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🧠 Comunicador AAC</h1>

      <div style={{
        minHeight: "60px",
        border: "2px solid #333",
        padding: "10px",
        marginBottom: "20px"
      }}>
        {sentence}
      </div>

      <input
        type="text"
        placeholder="Digite algo..."
        value={sentence}
        onChange={(e) => setSentence(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button onClick={clearSentence} style={{ marginBottom: "20px" }}>
        ❌ Limpar
      </button>

      <Tabs>
        {(activeTab) => {
          if (activeTab === "gerador") {
            return <p>Use as abas acima para montar a frase 👆</p>;
          }

          return (
            <WordGrid
              words={words[activeTab]}
              onSelect={addWord}
            />
          );
        }}
      </Tabs>
    </div>
  );
}

export default App;