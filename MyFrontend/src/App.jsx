import { Routes, Route, Link } from "react-router-dom";
import Home from "./home.jsx";
import Signup from "./Signup.jsx";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">Help</Link></li>
        <li><Link to="/signup">Log in</Link></li>
      </ul>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
}

export default App;