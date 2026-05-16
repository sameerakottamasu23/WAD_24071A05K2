import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <h1>Savana</h1>
      <nav className="site-navbar">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/playlist">Playlist</Link>
        <Link to="/albums">Albums</Link>
        <Link to="/player">Player</Link>
        <Link to="/subscription">Subscription</Link>
      </nav>
    </header>
  );
}

export default Header;
