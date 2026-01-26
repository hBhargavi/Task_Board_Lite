export default function TaskModal({ onClose, onSave }) {
  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Create Task</h3>

        <input placeholder="Title" />
        <select>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>

        <div style={{ marginTop: "10px" }}>
          <button onClick={onSave}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.4)"
};

const modalStyle = {
  background: "#fff",
  padding: "20px",
  width: "300px",
  margin: "100px auto"
};
