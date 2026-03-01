import { useState } from "react";

export default function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState("animais");

  return (
    <div>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setActiveTab("animais")}>🐶 Animais</button>
        <button onClick={() => setActiveTab("objetos")}>📦 Objetos</button>
        <button onClick={() => setActiveTab("necessidades")}>🛁 Necessidades</button>
        <button onClick={() => setActiveTab("frases")}>💬 Frases</button>
        <button onClick={() => setActiveTab("gerador")}>📝 Gerador</button>
      </div>

      <div>
        {children(activeTab)}
      </div>
    </div>
  );
}