import { useAuth } from "../AuthContext.jsx";

export default function Home() {
  const { user } = useAuth();
  return (
    <section className="card wide">
      <h2>Welcome, {user.name}</h2>
      <p className="muted">
        You are logged in as <strong>{user.role}</strong>
        {user.room_no ? ` (room ${user.room_no})` : ""}. Helper points: {user.points}.
      </p>
      <p>Sprint 1 is done: accounts and login. Posts, zones and search arrive in Sprint 2.</p>
    </section>
  );
}
