import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>Invoice System</h2>

      <div>
        <button onClick={() => navigate("/dashboard")} style={styles.btn}>
          Dashboard
        </button>
        <button onClick={() => navigate("/create")} style={styles.btn}>
          Create
        </button>
        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)",
    padding: "15px 25px",
    borderRadius: "16px",
    marginBottom: "20px",
    boxShadow: "0 10px 30px rgba(245, 158, 11, 0.2)",
    color: "white",
  },
  logo: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    color: "white",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  btn: {
    marginRight: "10px",
    background: "rgba(255, 255, 255, 0.3)",
    color: "#fff",
    padding: "10px 18px",
    border: "2px solid rgba(255, 255, 255, 0.5)",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  logout: {
    background: "rgba(255, 255, 255, 0.3)",
    color: "#fff",
    padding: "10px 18px",
    border: "2px solid rgba(255, 255, 255, 0.5)",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
};