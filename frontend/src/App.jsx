import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import TaskBoard from "./pages/TaskBoard";

export default function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="app">
      <Dashboard
        user={user}
        tasks={tasks}
        onLogout={() => setUser(null)}
      />

      <TaskBoard
        tasks={tasks}
        setTasks={setTasks}
      />
    </div>
  );
}
