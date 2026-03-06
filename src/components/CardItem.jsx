import { speak } from "../utils/speak";

export default function CardItem({ item }) {
  return (
    <div className="card" onClick={() => speak(item.label)}>
      <div style={{ fontSize: "40px" }}>{item.icon}</div>
      <div>{item.label}</div>
    </div>
  );
}