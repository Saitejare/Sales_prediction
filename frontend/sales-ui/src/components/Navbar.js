import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>Smart Sales AI</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/predict">Predict</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}
