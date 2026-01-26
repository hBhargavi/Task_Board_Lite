import TaskCard from "./TaskCard.jsx";

export default function TaskColumn({ title, tasks }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "30%" }}>
      <h3>{title}</h3>
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
