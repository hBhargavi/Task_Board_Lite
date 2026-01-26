import TaskColumn from "./TaskColumn";
import FiltersBar from "./FiltersBar";

const dummyTasks = [
  { id: 1, title: "Fix Login Bug", status: "TODO", priority: "HIGH" },
  { id: 2, title: "API Integration", status: "IN_PROGRESS", priority: "MEDIUM" },
  { id: 3, title: "Write Docs", status: "DONE", priority: "LOW" }
];

export default function TaskBoard() {
  return (
    <>
      <FiltersBar />
      <div style={{ display: "flex", gap: "20px" }}>
        <TaskColumn title="To Do" tasks={dummyTasks.filter(t => t.status === "TODO")} />
        <TaskColumn title="In Progress" tasks={dummyTasks.filter(t => t.status === "IN_PROGRESS")} />
        <TaskColumn title="Done" tasks={dummyTasks.filter(t => t.status === "DONE")} />
      </div>
    </>
  );
}
