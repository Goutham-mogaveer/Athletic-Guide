import React, { useEffect, useState } from "react";
import axios from "axios";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/tasks").then(res => setTasks(res.data));
  }, []);

  const addTask = () => {
    axios.post("http://localhost:5000/tasks", { task })
      .then(res => setTasks([...tasks, res.data]));
    setTask("");
  };

  const toggleTask = (id, done) => {
    axios.put(`http://localhost:5000/tasks/${id}`, { done: !done })
      .then(res => setTasks(tasks.map(t => t._id === id ? res.data : t)));
  };

  return (
    <div>
      <h2>To-Do List</h2>
      <input placeholder="New Task" value={task} onChange={e => setTask(e.target.value)} />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((t) => (
          <li key={t._id} onClick={() => toggleTask(t._id, t.done)}
              style={{ textDecoration: t.done ? "line-through" : "none" }}>
            {t.task}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
