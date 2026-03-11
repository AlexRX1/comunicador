import { useState } from "react";
import { Apple, Search } from "lucide-react";
import { foods } from "../data/foods";

export default function FoodsPage() {

  const [category, setCategory] = useState("fruits");
  const [search, setSearch] = useState("");

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "pt-BR";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const filteredFoods = foods[category].filter((food) =>
    food.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1>Alimentos</h1>

      <div className="category-buttons">

        <button onClick={() => setCategory("fruits")}>
          Frutas
        </button>

        <button onClick={() => setCategory("vegetables")}>
          Vegetais
        </button>

        <button onClick={() => setCategory("foods")}>
          Comidas
        </button>

        <button onClick={() => setCategory("typical")}>
          Típicas
        </button>

      </div>

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Pesquisar alimento..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="grid">

        {filteredFoods.map((food, index) => (

          <div
            key={index}
            className="card"
            onClick={() => speak(food)}
          >

            <Apple size={40} />

            <p>{food}</p>

          </div>

        ))}

      </div>

    </div>
  );
}