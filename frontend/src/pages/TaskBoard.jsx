import { useEffect, useState } from "react";

const dummyTasks = [
  { id: 1, title: "Learn React", status: "TODO" },
  { id: 2, title: "Build UI", status: "IN_PROGRESS" },
  { id: 3, title: "Test App", status: "DONE" }
];

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  setTasks(dummyTasks);
}, []);


  const filterTasks = status =>
    tasks.filter(task => task.status === status);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <Column title="To Do" tasks={filterTasks("TODO")} />
      <Column title="In Progress" tasks={filterTasks("IN_PROGRESS")} />
      <Column title="Done" tasks={filterTasks("DONE")} />
    </div>
  );
}

function Column({ title, tasks }) {
  return (
    <div style={{ width: "30%" }}>
      <h3>{title}</h3>
      {tasks.map(task => (
        <div
          key={task.id}
          style={{
            border: "1px solid #ccc",
            margin: "8px",
            padding: "8px"
          }}
        >
          {task.title}
        </div>
      ))}
    </div>
  );
}
