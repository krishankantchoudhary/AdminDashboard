import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={styles.navbar}>
      <h3 style={styles.title}>Dashboard</h3>
      
      <button style={styles.button} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Navbar;

//styles object
const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
  },
  title: {
    margin: 0,
    fontSize: "18px",
    color: "#111827"
  },
  button: {
    padding: "6px 14px",
    borderRadius: "6px",
    border: "1px solid #e5e7eb",
    backgroundColor: "#f9fafb",
    cursor: "pointer",
    fontSize: "14px"
  }
};
