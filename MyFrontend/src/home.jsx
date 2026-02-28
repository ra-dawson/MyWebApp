import { useEffect, useState } from "react";
import myImage from "./assets/Untitled-2.png";

function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5161/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Backend not running?", err));
  }, []);

  return (
    <div>
        <h1>Welcome to the Sample App</h1>
        <p>This is the home page for the sample application.</p>
        <img src={myImage} alt="" style={{width: "400px", marginTop: "20px"}}/>
      <h3>My Tasks</h3>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title} {task.isCompleted ? "✅" : "⏳"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;