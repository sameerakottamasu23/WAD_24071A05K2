import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit} className="form-box">
      <h2>Register</h2>

      <label>
        Name
        <input type="text" placeholder="Enter name" required />
      </label>

      <label>
        Email
        <input type="email" placeholder="Enter email" required />
      </label>

      <label>
        Password
        <input type="password" placeholder="Enter password" required />
      </label>

      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
