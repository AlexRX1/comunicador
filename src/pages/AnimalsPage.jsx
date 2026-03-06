import { useState } from "react";
import { Fish, Search } from "lucide-react";
import { animals } from "../data/animals";

export default function AnimalsPage() {
  const [category, setCategory] = useState("aquatic");
  const [search, setSearch] = useState("");

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  // 🔎 FILTRO
  const filteredAnimals = animals[category].filter((animal) =>
    animal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Animais</h1>

      <div className="category-buttons">
        <button onClick={() => setCategory("aquatic")}>Aquáticos</button>
        <button onClick={() => setCategory("terrestrial")}>Terrestres</button>
        <button onClick={() => setCategory("birds")}>Aves</button>
      </div>

      {/* 🔎 Campo de Pesquisa */}
      <div className="search-box">
        <Search size={18} />
        <input
          type="text"
          placeholder="Pesquisar animal..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid">
        {filteredAnimals.map((animal, index) => (
          <div
            key={index}
            className="card"
            onClick={() => speak(animal)}
          >
            <Fish size={40} />
            <p>{animal}</p>
          </div>
        ))}
      </div>
    </div>
  );
}