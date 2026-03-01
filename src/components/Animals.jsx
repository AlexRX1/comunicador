import { useState } from "react";
import { data } from "../../data/data";
import { speak } from "../../utils/speak";

export default function Animals() {
  const [category, setCategory] = useState("terrestres");
  const animals = data.animais[category];

  return (
    <>
      <h2>Animais</h2>

      <div>
        <button onClick={() => setCategory("terrestres")}>Terrestres</button>
        <button onClick={() => setCategory("aquaticos")}>Aquáticos</button>
        <button onClick={() => setCategory("voadores")}>Voadores</button>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {animals.map((animal) => (
          <button
            key={animal.id}
            onClick={() => speak(animal.label)}
          >
            <div style={{ fontSize: "40px" }}>{animal.icon}</div>
            {animal.label}
          </button>
        ))}
      </div>
    </>
  );
}