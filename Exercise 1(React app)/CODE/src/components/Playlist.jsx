import { Link } from "react-router-dom";

function Playlist() {
  const songs = [
    {
      title: "Aaya Sher",
      duration: "3:20",
    },
    {
      title: "Adiga Adiga",
      duration: "3:20",
    },
    {
      title: "Emitemito",
      duration: "3:20",
    },
  ];

  return (
    <div className="container music-page">
      <div className="playlist-header">
        <div>
          <p className="eyebrow">Featured playlist</p>
          <h1>Playlist</h1>
          <p>Fresh tracks, Telugu favorites, and a little extra energy.</p>
        </div>
        <Link className="play-link" to="/player">
          Open Player
        </Link>
      </div>

      <ul className="playlist-table">
        {songs.map((song, index) => (
          <li key={song.title}>
            <span className="song-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="song-info">
              <strong>{song.title}</strong>
            </span>
            <span>{song.duration}</span>
          </li>
        ))}
      </ul>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Playlist;
