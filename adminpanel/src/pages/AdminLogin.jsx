import { useState } from "react";
import API from "../services/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email) {
      alert("Please enter admin email");
      return;
    }
    setLoading(true);
    try {
      await API.post("/auth/send-otp", { email });
      localStorage.setItem("adminEmail", email);
      alert("✅ OTP sent to your email");
      window.location.href = "/otp";
    } catch (error) {
      alert("❌ Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>👨‍💼 Admin Login</h1>
          <p style={styles.subtitle}>Access Control Dashboard</p>
        </div>

        <div style={styles.formContainer}>
          <label style={styles.label}>Admin Email</label>
          <input
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          <button 
            className="btn" 
            onClick={handleLogin}
            disabled={loading}
            style={styles.button}
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fefce8 0%, #fffbeb 100%)",
    padding: "20px",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 20px 60px rgba(245, 158, 11, 0.2)",
    border: "3px solid #fcd34d",
    width: "100%",
    maxWidth: "400px",
    overflow: "hidden",
  },
  header: {
    background: "linear-gradient(135deg, #ef4444 0%, #f97316 100%)",
    padding: "40px 20px",
    textAlign: "center",
    color: "white",
  },
  title: {
    margin: "0",
    fontSize: "28px",
    fontWeight: "700",
  },
  subtitle: {
    margin: "10px 0 0 0",
    fontSize: "14px",
    opacity: "0.9",
  },
  formContainer: {
    padding: "40px 25px",
  },
  label: {
    display: "block",
    marginBottom: "10px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    border: "2px solid #fcd34d",
    borderRadius: "12px",
    fontSize: "14px",
    marginBottom: "20px",
    boxSizing: "border-box",
    transition: "all 0.3s ease",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 5px 15px rgba(239, 68, 68, 0.2)",
  },
};