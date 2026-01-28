export default function FiltersBar() {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Task Board</h2>

      <select>
        <option>Filter by Status</option>
      </select>

      <select>
        <option>Filter by Priority</option>
      </select>

      <button>Create Task</button>
    </div>
  );
}
