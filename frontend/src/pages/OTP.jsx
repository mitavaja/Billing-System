import { useState } from "react";
import API from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const query = new URLSearchParams(useLocation().search);
  const email = query.get("email");
  const navigate = useNavigate();

  const handleVerify = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }
    setLoading(true);
    try {
      const res = await API.post("/auth/verify-otp", { email, otp });
      localStorage.setItem("token", res.data.token);
      alert("✅ Login successful");
      navigate("/dashboard");
    } catch (error) {
      alert("❌ " + (error.response?.data?.message || "Verification failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>✅ Verify OTP</h1>
          <p style={styles.subtitle}>Enter the code sent to {email}</p>
        </div>

        <div style={styles.formContainer}>
          <label style={styles.label}>OTP Code (6 digits)</label>
          <input
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={styles.input}
            maxLength="6"
          />
          <button 
            onClick={handleVerify}
            disabled={loading}
            style={styles.button}
          >
            {loading ? "Verifying..." : "Verify OTP"}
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
    background: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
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
    fontSize: "18px",
    letterSpacing: "8px",
    marginBottom: "20px",
    boxSizing: "border-box",
    textAlign: "center",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 5px 15px rgba(139, 92, 246, 0.2)",
  },
};