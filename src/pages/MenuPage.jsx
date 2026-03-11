import { Info, Mail, BookOpen, Heart, Globe } from "lucide-react";
import logo from "../assets/logo512.png";

export default function MenuPage() {

  const openLink = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="menu-page">

      {/* LOGO */}
      <div className="menu-header">
        <img src={logo} alt="Explora+" className="menu-logo" />
      </div>

      <div className="menu-list">

        {/* SOBRE */}
        <div className="menu-card">

          <div className="menu-icon">
            <Info size={20} />
          </div>

          <div className="menu-text">
            <span>Sobre o aplicativo</span>
            <small>Conheça o objetivo do Explora+</small>
          </div>

        </div>

        <div
          className="menu-card"
          onClick={() =>
            openLink("https://alexrx1.github.io/link-tree-dg/")
          }
        >

          <div className="menu-icon">
            <Mail size={20} />
          </div>

          <div className="menu-text">
            <span>Meu contato</span>
            <small>Fale diretamente comigo</small>
          </div>

        </div>

        <div className="menu-card support">

          <div className="menu-icon">
            <Heart size={20} />
          </div>

          <div className="menu-text">
            <span>Apoiar o projeto</span>
            <small>Ajude o Explora+ a crescer</small>
          </div>

        </div>

      </div>

    </div>
  );
}