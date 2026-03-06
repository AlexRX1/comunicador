import { useParams, useNavigate } from "react-router-dom";
import { animals } from "../data/animals";
import { Play } from "lucide-react";

export default function AnimalDetailPage() {
  const { category, name } = useParams();
  const navigate = useNavigate();

  const animal = animals[category].find(
    (a) => a.name === name
  );

  if (!animal) return <p>Animal não encontrado</p>;

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(animal.name);
    utterance.lang = "pt-BR";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)}>← Voltar</button>

      <h1>{animal.name}</h1>

      <button onClick={speak}>
        <Play size={20} /> Falar nome
      </button>

      <p>{animal.description}</p>

      <div className="image-gallery">
        {animal.images.map((img, index) => (
          <img key={index} src={img} alt={animal.name} />
        ))}
      </div>
    </div>
  );
}