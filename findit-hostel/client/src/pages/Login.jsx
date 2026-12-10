import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(form);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>Log in</h2>
      <p className="muted">Hostel Lost &amp; Found: post, prove, match, reunite.</p>
      {error && <div className="error">{error}</div>}
      <label>Email</label>
      <input name="email" type="email" value={form.email} onChange={onChange} required />
      <label>Password</label>
      <input name="password" type="password" value={form.password} onChange={onChange} required />
      <button className="btn" type="submit">Log in</button>
      <p className="muted">New here? <Link to="/register">Create an account</Link></p>
    </form>
  );
}
