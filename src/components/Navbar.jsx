import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard">
        <h2>TaskManager</h2>
      </Link>

      {user && (
        <div>
          <Link to="/dashboard">Dashboard</Link>
          {" | "}
          <Link to="/profile">Profile</Link>
          {" | "}
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;