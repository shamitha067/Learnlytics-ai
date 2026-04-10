import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = localStorage.getItem("currentUser");

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user}! 👋</h1>
        <p className="dashboard-subtitle">Your personalized learning hub</p>
      </div>

      <div className="dashboard-grid">
        <div className="feature-card subjects-card">
          <div className="card-icon">📚</div>
          <h2>Subjects & Quizzes</h2>
          <p>Test your knowledge with interactive quizzes across multiple subjects</p>
          <button
            className="card-btn subjects-btn"
            onClick={() => navigate("/subjects")}
          >
            Browse Subjects
          </button>
        </div>

        <div className="feature-card notes-card">
          <div className="card-icon">📝</div>
          <h2>Notes & Revision</h2>
          <p>Organize your notes, track topics, and build your revision checklist</p>
          <button
            className="card-btn notes-btn"
            onClick={() => navigate("/notes-tracker")}
          >
            Open Tracker
          </button>
        </div>
      </div>

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
}



// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const user = localStorage.getItem("currentUser");

//   const handleLogout = () => {
//     localStorage.removeItem("currentUser");
//     navigate("/");
//   };

//   return (
//     <div style={styles.container}>
//       <h1>Welcome, {user}!</h1>
//       <p>This is your dashboard.</p>

//       <button
//         style={styles.subjectBtn}
//         onClick={() => navigate("/subjects")}
//       >
//         View Subjects
//       </button>

//       <button onClick={handleLogout} style={styles.button}>
//         Logout
//       </button>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     backgroundColor: "#fff",
//     padding: "40px",
//     borderRadius: "8px",
//     boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//     textAlign: "center",
//     width: "400px",
//   },
//   subjectBtn: {
//     marginTop: "15px",
//     padding: "10px 20px",
//     borderRadius: "5px",
//     border: "none",
//     backgroundColor: "#4CAF50",
//     color: "#fff",
//     fontWeight: "bold",
//     cursor: "pointer",
//   },
//   button: {
//     marginTop: "20px",
//     padding: "10px 20px",
//     borderRadius: "5px",
//     border: "none",
//     backgroundColor: "#f44336",
//     color: "#fff",
//     fontWeight: "bold",
//     cursor: "pointer",
//   },
// };