export default function Dashboard({ user, tasks, onLogout }) {
  const completed = tasks.filter(t => t.status === "Done").length;
  const pending = tasks.length - completed;

  return (
    <aside className="sidebar">
      <h2>👋 Hi, {user}</h2>

      <div className="stats">
        <p>📌 Total Tasks: {tasks.length}</p>
        <p>✅ Completed: {completed}</p>
        <p>⏳ Pending: {pending}</p>
      </div>

      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </aside>
  );
}
