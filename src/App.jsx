import { useState } from "react";
import { episodeList } from "./data";
import "./index.css";

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  // Return
  return (
    <div className="app-container">
      <header>
        <h1>
          <span>Dark Echoes</span>
        </h1>
      </header>

      <main className="content">
        {/* list nav */}
        <EpisodeList
          episodes={episodes}
          selectedEpisode={selectedEpisode}
          onSelectEpisode={setSelectedEpisode}
        />

        {/* Detailed View */}
        <EpisodeDetails episode={selectedEpisode} />
      </main>
    </div>
  );
}

function EpisodeList({ episodes, selectedEpisode, onSelectEpisode }) {
  return (
    <nav className="episode-list">
      <h2>
        <span>Episodes</span>
      </h2>
      <ul>
        {episodes.map((episode) => (
          <li
            key={episode.id}
            className={selectedEpisode?.id === episode.id ? "selected" : ""}
            onClick={() => onSelectEpisode(episode)}
          >
            {episode.title}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function EpisodeDetails({ episode }) {
  if (!episode) {
    return (
      <span>
        <div className="episode-details empty">
          <p>Please select an episode from the list to see more about it.</p>
        </div>
      </span>
    );
  }
  return (
    <span>
      <section className="episode-details">
        {" "}
        <h2>
          Episode {episode.id}: {episode.title}
        </h2>
        <p className="description">{episode.description}</p>
      </section>
    </span>
  );
}
