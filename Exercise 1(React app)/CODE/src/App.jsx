import { Route, Routes } from "react-router-dom";
import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Playlist from "./components/Playlist.jsx";
import Albums from "./components/Albums.jsx";
import Player from "./components/Player.jsx";
import Subscription from "./components/Subscription.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/playlist" element={<Playlist />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/player" element={<Player />} />
          <Route path="/subscription" element={<Subscription />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
