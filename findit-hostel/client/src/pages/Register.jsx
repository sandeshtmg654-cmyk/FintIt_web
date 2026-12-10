import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", room_no: "", phone: "" });
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>Create your account</h2>
      {error && <div className="error">{error}</div>}
      <label>Full name</label>
      <input name="name" value={form.name} onChange={onChange} required />
      <label>Email</label>
      <input name="email" type="email" value={form.email} onChange={onChange} required />
      <label>Password (at least 8 characters)</label>
      <input name="password" type="password" value={form.password} onChange={onChange} minLength={8} required />
      <div className="row">
        <div>
          <label>Room no.</label>
          <input name="room_no" value={form.room_no} onChange={onChange} placeholder="B-204" />
        </div>
        <div>
          <label>Phone (kept private)</label>
          <input name="phone" value={form.phone} onChange={onChange} placeholder="98XXXXXXXX" />
        </div>
      </div>
      <button className="btn" type="submit">Register</button>
      <p className="muted">Already have an account? <Link to="/login">Log in</Link></p>
    </form>
  );
}
