import { NavLink } from "react-router-dom";
import { Home, MessageCircle, Menu } from "lucide-react";

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/"><Home size={24} /></NavLink>

      <NavLink to="/builder">
        <MessageCircle size={24} />
      </NavLink>

      <NavLink to="/menu">
        <Menu size={24} />
      </NavLink>
    </nav>
  );
}