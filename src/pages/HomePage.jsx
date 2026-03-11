import { useNavigate } from "react-router-dom";
import {
  PawPrint,
  Home,
  Apple,
  Briefcase,
  MessageCircle,
  BookOpen
} from "lucide-react";

import logo from "../assets/logo512.png";

export default function HomePage() {

  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* HEADER */}

      <div className="home-header">
        <img src={logo} alt="Explora+" className="app-logo" />
      </div>


      {/* HERO */}

      <section className="hero">

        <h1>
          Aprenda de forma <span>inteligente</span>
        </h1>

        <p>
          Toque Escute Descubra
        </p>

      </section>


      {/* CATEGORIAS */}

      <section className="categories">

        <h2 className="categories-title">
          Categorias
        </h2>

        <div className="categories-grid">

          <div
            className="category-card animals"
            onClick={() => navigate("/animais")}
          >
            <div className="icon-box">
              <PawPrint size={28} />
            </div>

            <h3>Animais</h3>
            <p>Explore a fauna</p>
          </div>


          <div
            className="category-card objects"
            onClick={() => navigate("/objetos")}
          >
            <div className="icon-box">
              <Home size={28} />
            </div>

            <h3>Objetos</h3>
            <p>Dia a dia</p>
          </div>


          <div
            className="category-card foods"
            onClick={() => navigate("/alimentos")}
          >
            <div className="icon-box">
              <Apple size={28} />
            </div>

            <h3>Alimentos</h3>
            <p>Frutas e comidas</p>
          </div>


          <div
            className="category-card jobs"
            onClick={() => navigate("/profissoes")}
          >
            <div className="icon-box">
              <Briefcase size={28} />
            </div>

            <h3>Profissões</h3>
            <p>O que as pessoas fazem</p>
          </div>
        </div>

      </section>

    </div>
  );
}