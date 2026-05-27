import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>👨‍💼 Admin Dashboard</h2>

      <button
        className="btn-danger"
        onClick={() => {
          localStorage.clear();
          navigate("/");
        }}
        style={styles.logoutBtn}
      >
        Logout
      </button>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)",
    padding: "20px 25px",
    borderRadius: "16px",
    marginBottom: "25px",
    boxShadow: "0 10px 30px rgba(245, 158, 11, 0.2)",
  },
  logo: {
    margin: 0,
    color: "white",
    fontSize: "24px",
    fontWeight: "700",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  logoutBtn: {
    background: "rgba(255, 255, 255, 0.3)",
    border: "2px solid rgba(255, 255, 255, 0.5)",
    color: "white",
  },
};