import TaskModal from "../components/TaskModal";

const [showModal, setShowModal] = useState(false);

<button onClick={() => setShowModal(true)}>Add Task</button>

{showModal && (
  <TaskModal
    onClose={() => setShowModal(false)}
    onSave={() => setShowModal(false)}
  />
)}
