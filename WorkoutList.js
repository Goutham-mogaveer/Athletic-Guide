import React, { useEffect, useState } from "react";
import axios from "axios";

function WorkoutList() {
  const [workouts, setWorkouts] = useState([]);
  const [sport, setSport] = useState("");
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/workouts").then(res => setWorkouts(res.data));
  }, []);

  const addWorkout = () => {
    axios.post("http://localhost:5000/workouts", { sport, name, duration })
      .then(res => setWorkouts([...workouts, res.data]));
  };

  return (
    <div>
      <h2>Workout List</h2>
      <input placeholder="Sport" value={sport} onChange={e => setSport(e.target.value)} />
      <input placeholder="Workout Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Duration (min)" value={duration} onChange={e => setDuration(e.target.value)} />
      <button onClick={addWorkout}>Add Workout</button>
      <ul>
        {workouts.map((w, i) => (
          <li key={i}>{w.sport} - {w.name} ({w.duration} min)</li>
        ))}
      </ul>
    </div>
  );
}

export default WorkoutList;
