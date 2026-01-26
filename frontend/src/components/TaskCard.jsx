export default function TaskCard({ task }) {
  return (
    <div style={{ border: "1px solid #999", marginBottom: "10px", padding: "8px" }}>
      <strong>{task.title}</strong>
      <p>Priority: {task.priority}</p>
    </div>
  );
}
