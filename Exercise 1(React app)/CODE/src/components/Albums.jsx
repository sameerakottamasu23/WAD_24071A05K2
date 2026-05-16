import { Link } from "react-router-dom";

function Albums() {
  const albums = ["Top Hits", "Acoustic Mood", "Workout Mix"];

  return (
    <div className="container">
      <h1>Albums</h1>
      <div className="simple-list">
        {albums.map((album) => (
          <div className="list-item" key={album}>
            <h3>{album}</h3>
            <p>Music album</p>
          </div>
        ))}
      </div>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Albums;
