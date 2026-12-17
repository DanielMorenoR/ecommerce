import { useState } from "react";
import { useNavigate } from "react-router";
import { registerUser } from "../api/users";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await registerUser(email, password);
      navigate("/user/login");
    } catch (err) {
      setError(err.response?.data?.data || "could not connect to the server");
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button>Submit</button>
      <p>{error}</p>
    </form>
  );
}
