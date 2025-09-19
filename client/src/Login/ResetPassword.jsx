import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../utils/api";

export default function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";

  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    try {
      const res = await resetPassword(email, password);
      setMsg(res.data.message);
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to reset password");
    }
  };

  if (!email) return <p>No email provided. Go back to Forgot Password.</p>;

  return (
    <form  className="post-form-container" onSubmit={handleSubmit}>
      <h2>Reset Password - {email}</h2>
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="New password"
        required
      />
      <button type="submit">Update Password</button>
      {msg && <p style={{color:'green'}}>{msg}</p>}
      {err && <p style={{color:'red'}}>{err}</p>}
    </form>
  );
}
