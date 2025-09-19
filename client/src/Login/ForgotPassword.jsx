import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../utils/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await forgotPassword(email);
      // Email is valid → go to reset page and pass email in state
      navigate("/reset", { state: { email } });
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data);
    }
  };

  return (
    <form  className="post-form-container" onSubmit={handleSubmit}>
      <h2>Forgot Password</h2>
      <input
        className="w-full px-4 py-2 border rounded bg-white text-black m-3"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />
      <button type="submit">Verify Email</button>
      {error && <p style={{color:'red'}}>{error}</p>}
    </form>
  );
}