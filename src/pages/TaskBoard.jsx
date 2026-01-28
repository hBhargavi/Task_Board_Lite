import { useEffect, useState } from "react";
import {
  getTasks,
  updateTask,
  deleteTask,
} from "../api/taskApi";
import TaskModal from "../components/TaskModal";

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [draggedTask, setDraggedTask] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // SEARCH & FILTER
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");

  // LOAD TASKS
  const loadTasks = () => {
    getTasks()
      .then((res) => setTasks(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // FILTER LOGIC
  const filterTasks = (status) =>
    tasks.filter((task) => {
      const matchesStatus =
        status === "ALL" || task.status === status;

      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesPriority =
        filterPriority === "ALL" ||
        task.priority === filterPriority;

      const matchesGlobalStatus =
        filterStatus === "ALL" ||
        task.status === filterStatus;

      return (
        matchesStatus &&
        matchesSearch &&
        matchesPriority &&
        matchesGlobalStatus
      );
    });

  // DROP HANDLER
  const handleDrop = (newStatus) => {
    if (!draggedTask || draggedTask.status === newStatus) return;

    const updated = { ...draggedTask, status: newStatus };

    updateTask(updated.id, updated).then(loadTasks);
  };

  return (
    <div className="task-board">
      <h2>📋 Task Board</h2>

      <button onClick={() => setShowModal(true)}>
        + Create Task
      </button>

      {showModal && (
        <TaskModal
          onClose={() => setShowModal(false)}
          onSave={() => {
            setShowModal(false);
            loadTasks();
          }}
        />
      )}

      {/* FILTER BAR */}
      <div className="filters">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="ALL">All Priorities</option>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option value="TODO">TODO</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>
      </div>

      {/* COLUMNS */}
      <div className="columns">
        <Column
          title="To Do"
          status="TODO"
          tasks={filterTasks("TODO")}
          onDrop={handleDrop}
          onDragStart={setDraggedTask}
          onTaskClick={(task) => {
            setSelectedTask(task);
            setIsEditing(true);
          }}
        />

        <Column
          title="In Progress"
          status="IN_PROGRESS"
          tasks={filterTasks("IN_PROGRESS")}
          onDrop={handleDrop}
          onDragStart={setDraggedTask}
          onTaskClick={(task) => {
            setSelectedTask(task);
            setIsEditing(true);
          }}
        />

        <Column
          title="Done"
          status="DONE"
          tasks={filterTasks("DONE")}
          onDrop={handleDrop}
          onDragStart={setDraggedTask}
          onTaskClick={(task) => {
            setSelectedTask(task);
            setIsEditing(true);
          }}
        />
      </div>

      {/* EDIT PANEL */}
      {isEditing && selectedTask && (
        <div className="edit-panel">
          <h3>Edit Task</h3>

          <input
            value={selectedTask.title}
            onChange={(e) =>
              setSelectedTask({
                ...selectedTask,
                title: e.target.value,
              })
            }
          />

          <textarea
            value={selectedTask.description}
            onChange={(e) =>
              setSelectedTask({
                ...selectedTask,
                description: e.target.value,
              })
            }
          />

          <div className="actions">
            <button
              onClick={() => {
                updateTask(selectedTask.id, selectedTask)
                  .then(loadTasks)
                  .then(() => {
                    setIsEditing(false);
                    setSelectedTask(null);
                  });
              }}
            >
              Update
            </button>

            <button
              className="danger"
              onClick={() => {
                if (!window.confirm("Delete task?")) return;

                deleteTask(selectedTask.id)
                  .then(loadTasks)
                  .then(() => {
                    setIsEditing(false);
                    setSelectedTask(null);
                  });
              }}
            >
              Delete
            </button>

            <button
              onClick={() => {
                setIsEditing(false);
                setSelectedTask(null);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= COLUMN ================= */

function Column({
  title,
  status,
  tasks,
  onDrop,
  onDragStart,
  onTaskClick,
}) {
  return (
    <div
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDrop(status)}
    >
      <h3>{title}</h3>

      {tasks.map((task) => (
        <div
          key={task.id}
          className="task-card"
          draggable
          onDragStart={() => onDragStart(task)}
          onClick={() => onTaskClick(task)}
        >
          <strong>{task.title}</strong>
          <p>{task.description}</p>

          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
        </div>
      ))}
    </div>
  );
}
