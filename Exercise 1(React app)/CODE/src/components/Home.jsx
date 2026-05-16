import { Link } from "react-router-dom";
import Register from "./Register.jsx";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to Savana</h1>
      <p>Listen to your favorite songs, playlists, and albums.</p>

      <Link className="play-link" to="/login">
        Login
      </Link>

      <Register />
    </div>
  );
}

export default Home;
