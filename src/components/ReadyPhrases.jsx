import { data } from "../data/words";
import { speak } from "../utils/speak";

export default function ReadyPhrases() {
  return (
    <div>
      <h2>Frases Prontas</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {data.frases.map((phrase) => (
          <button
            key={phrase.id}
            onClick={() => speak(phrase.label)}
            style={{ padding: "20px", fontSize: "18px" }}
          >
            <div style={{ fontSize: "30px" }}>{phrase.icon}</div>
            {phrase.label}
          </button>
        ))}
      </div>
    </div>
  );
}