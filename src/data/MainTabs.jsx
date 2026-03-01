import { useState } from "react";

export default function MainTabs({ children }) {
  const [tab, setTab] = useState("animais");

  return (
    <>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setTab("animais")}>🐶 Animais</button>
        <button onClick={() => setTab("objetos")}>📦 Objetos</button>
        <button onClick={() => setTab("frases")}>💬 Frases</button>
        <button onClick={() => setTab("builder")}>📝 Montar</button>
      </div>

      {children(tab)}
    </>
  );
}