import { Volume2 } from "lucide-react";

export default function Card({ label, icon: Icon }) {
  return (
    <div className="card">
      <div className="icon-area">
        {Icon && <Icon size={60} />}
      </div>

      <p className="card-title">{label}</p>

      <Volume2 className="sound-icon" size={18} />
    </div>
  );
}