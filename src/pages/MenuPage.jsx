import { Info, Mail, BookOpen } from "lucide-react";

export default function MenuPage() {
  return (
    <div className="menu-page">

      <h1>Menu</h1>

      <div className="menu-list">

        <div className="menu-card">

          <div className="menu-icon">
            <Info size={20} />
          </div>

          <div className="menu-text">
            <span>Sobre o aplicativo</span>
            <small>Entenda o objetivo do Explora+</small>
          </div>

        </div>


        <div className="menu-card">

          <div className="menu-icon">
            <Mail size={20} />
          </div>

          <div className="menu-text">
            <span>Meu contato</span>
            <small>Fale diretamente comigo</small>
          </div>

        </div>


        <div className="menu-card">

          <div className="menu-icon">
            <BookOpen size={20} />
          </div>

          <div className="menu-text">
            <span>Saiba mais</span>
            <small>Aprenda mais sobre comunicação</small>
          </div>

        </div>

      </div>

    </div>
  );
}