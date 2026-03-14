import { useState } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if(task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const handleDelete = (index) => {
    const newTasks = tasks.filter((t, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">

      <h1 className="main-id">To-Do List App</h1>

      <h3>Enter your task:</h3>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button className="button add" onClick={handleAdd}>
        ADD
      </button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            {t}
            <button
              className="button delete"
              onClick={() => handleDelete(index)}
            >
              DELETE
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
