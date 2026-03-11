import { useState } from "react";
import { Briefcase, Search } from "lucide-react";
import { jobs } from "../data/jobs";

export default function JobsPage() {

  const [category, setCategory] = useState("health");
  const [search, setSearch] = useState("");

  const speak = (text) => {

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "pt-BR";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);

  };

  const filteredJobs = jobs[category].filter((job) =>
    job.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1>Profissões</h1>

      <div className="category-buttons">

        <button onClick={() => setCategory("health")}>
          Saúde
        </button>

        <button onClick={() => setCategory("education")}>
          Educação
        </button>

        <button onClick={() => setCategory("services")}>
          Serviços
        </button>

        <button onClick={() => setCategory("technology")}>
          Tecnologia
        </button>

      </div>

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Pesquisar profissão..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="grid">

        {filteredJobs.map((job, index) => (

          <div
            key={index}
            className="card"
            onClick={() => speak(job)}
          >

            <Briefcase size={40} />

            <p>{job}</p>

          </div>

        ))}

      </div>

    </div>
  );
}