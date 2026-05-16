import { Link } from "react-router-dom";

function Dashboard() {
  const pages = [
    {
      path: "/playlist",
      title: "Playlist",
      text: "View your saved songs.",
    },
    {
      path: "/albums",
      title: "Albums",
      text: "Browse music albums.",
    },
    {
      path: "/player",
      title: "Player",
      text: "Play and pause songs.",
    },
    {
      path: "/subscription",
      title: "Subscription",
      text: "Choose your music plan.",
    },
  ];

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Choose where you want to go next.</p>
      </div>

      <nav className="dashboard-grid">
        {pages.map((page) => (
          <Link className="dashboard-card" to={page.path} key={page.path}>
            <h2>{page.title}</h2>
            <p>{page.text}</p>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default Dashboard;
