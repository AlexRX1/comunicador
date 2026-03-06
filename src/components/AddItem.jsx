import { useState } from "react";

export default function AddItem({ onAdd }) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <div style={{ marginTop: 30 }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Adicionar novo"
        style={{
          padding: 10,
          borderRadius: 10,
          border: "1px solid #ccc",
          marginRight: 10
        }}
      />
      <button onClick={handleAdd}>Adicionar</button>
    </div>
  );
}