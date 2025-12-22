import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../../api/authApi";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch(error){
      console.log("logot failed", error);
    }
    navigate("/login");
  };

  return (
    <header className="header">
      <h1 className="logo">Task Manager</h1>

      <div className="header-actions">
        {/* PROFILE */}
        <Link to="/profile" className="profile-btn">
          Profile
        </Link>

        {/* LOGOUT */}
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
