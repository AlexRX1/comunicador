export default function WordGrid({ words, onSelect }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "15px"
    }}>
      {words.map((word) => (
        <button
          key={word.id}
          onClick={() => onSelect(word.label)}
          style={{
            padding: "20px",
            fontSize: "18px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          <div style={{ fontSize: "30px" }}>{word.icon}</div>
          {word.label}
        </button>
      ))}
    </div>
  );
}