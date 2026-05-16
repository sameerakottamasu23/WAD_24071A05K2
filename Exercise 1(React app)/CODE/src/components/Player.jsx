import { useState } from "react";
import { Link } from "react-router-dom";

const songs = ["Aaya Sher", "Adiga Adiga", "Emitemito"];

function Player() {
  const [songIndex, setSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="container">
      <h1>Player</h1>
      <p>Current Song: {songs[songIndex]}</p>
      <p>Status: {isPlaying ? "Playing" : "Paused"}</p>
      <p>Now playing from your playlist...</p>

      <div className="button-row">
        <button onClick={() => setIsPlaying(true)}>Play</button>
        <button onClick={() => setIsPlaying(false)}>Pause</button>
        <button onClick={() => setSongIndex((songIndex + 1) % songs.length)}>
          Next
        </button>
      </div>

      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Player;
