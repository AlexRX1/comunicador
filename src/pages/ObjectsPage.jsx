import { useState } from "react";
import { Sofa, Search } from "lucide-react";
import { objects } from "../data/objects";

export default function ObjectsPage() {
  const [category, setCategory] = useState("quarto");
  const [search, setSearch] = useState("");

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const filteredObjects = objects[category].filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Objetos</h1>

      <div className="category-buttons">
        <button onClick={() => setCategory("quarto")}>Quarto</button>
        <button onClick={() => setCategory("sala")}>Sala</button>
        <button onClick={() => setCategory("cozinha")}>Cozinha</button>
        <button onClick={() => setCategory("banheiro")}>Banheiro</button>
      </div>

      {/* 🔎 Pesquisa */}
      <div className="search-box">
        <Search size={18} />
        <input
          type="text"
          placeholder="Pesquisar objeto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid">
        {filteredObjects.map((item, index) => (
          <div
            key={index}
            className="card"
            onClick={() => speak(item)}
          >
            <Sofa size={40} />
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}