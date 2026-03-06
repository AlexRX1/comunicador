import { useNavigate } from "react-router-dom";
import { PawPrint, Home } from "lucide-react";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      <header className="home-header">
        <h2 className="logo">Explora+</h2>
      </header>

      <section className="hero">
        <h1>
          Aprenda de forma <span>inteligente</span>
        </h1>
        <p>Toque. Escute. Descubra.</p>
      </section>

      <section className="main-cards">

        <div
          className="feature-card"
          onClick={() => navigate("/animais")}
        >
          <PawPrint size={36} />
          <h3>Animais</h3>
          <p>Explore o mundo animal</p>
        </div>

        <div
          className="feature-card"
          onClick={() => navigate("/objetos")}
        >
          <Home size={36} />
          <h3>Objetos</h3>
          <p>Aprenda objetos do dia a dia</p>
        </div>

      </section>

    </div>
  );
}