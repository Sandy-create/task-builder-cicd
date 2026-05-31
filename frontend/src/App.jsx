import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://107.20.15.135:30081";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks`);
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async () => {
    if (!title.trim()) return;

    try {
      if (editingId) {
        await axios.put(`${API_URL}/tasks/${editingId}`, {
          title,
        });

        setEditingId(null);
      } else {
        await axios.post(`${API_URL}/tasks`, {
          title,
        });
      }

      setTitle("");
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const editTask = (task) => {
    setTitle(task.title);
    setEditingId(task._id);
  };

  return (
    <div className="container">
      <h1>Task Builder</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <div className="task-item" key={task._id}>
            <span>{task.title}</span>

            <div className="buttons">
              <button onClick={() => deleteTask(task._id)}>
                Delete
              </button>

              <button onClick={() => editTask(task)}>
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
