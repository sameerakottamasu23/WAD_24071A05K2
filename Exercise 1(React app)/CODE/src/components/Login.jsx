import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/dashboard");
  }

  return (
    <div className="container">
      <h1>Login</h1>
      <p>Listen to playlists, albums, and songs online.</p>

      <form onSubmit={handleSubmit} className="form-box">
        <label>
          Email
          <input type="email" placeholder="Enter email" required />
        </label>

        <label>
          Password
          <input type="password" placeholder="Enter password" required />
        </label>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
