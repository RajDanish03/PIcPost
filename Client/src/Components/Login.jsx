import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // for redirect after login
  

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await loginUser(email, password);
      alert("Login successful!");
      setEmail("");
      setPassword("");
      navigate("/"); // redirect to home/feed
      window.location.reload(); // update navbar
    } catch (err) {
      alert("Login failed. Check credentials.");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleLogin}
      style={{ maxWidth: "400px", margin: "2rem auto" }}
    >
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="form-control mb-2"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="form-control mb-2"
      />
      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
