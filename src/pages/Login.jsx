import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Get users from localStorage
  const getUsers = () => {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
  };

  // Save users to localStorage
  const saveUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (isRegister) {
      // Registration
      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      const users = getUsers();
      if (users.find((u) => u.username === username)) {
        setError("Username already exists");
        return;
      }

      // Save new user
      users.push({ username, password, createdAt: new Date().toISOString() });
      saveUsers(users);
      
      alert("Registration successful! Please login.");
      setIsRegister(false);
      setPassword("");
      setConfirmPassword("");
    } else {
      // Login
      const users = getUsers();
      const user = users.find(
        (u) => u.username === username && u.password === password
      );

      if (user) {
        localStorage.setItem("currentUser", username);
        // Initialize progress if not exists
        const progress = JSON.parse(localStorage.getItem("progress") || "{}");
        if (!progress[username]) {
          progress[username] = {
            DBMS: { attempted: false, score: 0, questions: [] },
            OS: { attempted: false, score: 0, questions: [] },
            JAVA: { attempted: false, score: 0, questions: [] }
          };
          localStorage.setItem("progress", JSON.stringify(progress));
        }
        navigate("/dashboard");
      } else {
        setError("Invalid username or password");
      }
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.backgroundPattern}></div>
      <div style={styles.container}>
        <div style={styles.logoContainer}>
          <div style={styles.logo}>🎓</div>
          <h1 style={styles.title}>Learnlytics AI</h1>
          <p style={styles.subtitle}>Smart Learning Platform</p>
        </div>

        <h2 style={styles.formTitle}>
          {isRegister ? "Create Account" : "Welcome Back"}
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              placeholder="Enter username"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="Enter password"
            />
          </div>

          {isRegister && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={styles.input}
                placeholder="Confirm password"
              />
            </div>
          )}

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" style={styles.button}>
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p style={styles.toggleText}>
          {isRegister ? "Already have an account?" : "Don't have an account?"}
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
              setPassword("");
              setConfirmPassword("");
            }}
            style={styles.toggleButton}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
    overflow: "hidden",
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)
    `,
  },
  container: {
    background: "rgba(255, 255, 255, 0.95)",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    width: "380px",
    position: "relative",
    zIndex: 1,
  },
  logoContainer: {
    textAlign: "center",
    marginBottom: "30px",
  },
  logo: {
    fontSize: "60px",
    marginBottom: "10px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    margin: 0,
  },
  subtitle: {
    color: "#666",
    fontSize: "14px",
    margin: "5px 0 0 0",
  },
  formTitle: {
    textAlign: "center",
    color: "#333",
    fontSize: "22px",
    marginBottom: "25px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#555",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "10px",
    border: "2px solid #e0e0e0",
    fontSize: "14px",
    transition: "all 0.3s ease",
    outline: "none",
  },
  button: {
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  error: {
    color: "#e74c3c",
    fontSize: "13px",
    textAlign: "center",
    padding: "10px",
    backgroundColor: "#ffeaea",
    borderRadius: "8px",
  },
  toggleText: {
    textAlign: "center",
    marginTop: "20px",
    color: "#666",
    fontSize: "14px",
  },
  toggleButton: {
    background: "none",
    border: "none",
    color: "#667eea",
    fontWeight: "bold",
    cursor: "pointer",
    marginLeft: "5px",
    fontSize: "14px",
  },
};

