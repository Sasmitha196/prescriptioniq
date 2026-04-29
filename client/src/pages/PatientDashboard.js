import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function PatientDashboard() {
  const [prescriptions, setPrescriptions] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/prescriptions/${user.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => setPrescriptions(res.data));
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/prescriptions/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setPrescriptions(prescriptions.filter((p) => p.id !== id));
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>💊 Welcome, {user.name}</h2>
        <div style={styles.headerButtons}>
          <button style={styles.addBtn} onClick={() => navigate("/add-prescription")}>+ Add Prescription</button>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={styles.grid}>
        {prescriptions.length === 0 && <p>No prescriptions yet.</p>}
        {prescriptions.map((p) => (
          <div key={p.id} style={styles.card}>
            <h3>Dr. {p.doctor_name}</h3>
            <p>📅 {p.date_issued}</p>
            <p>📝 {p.notes}</p>
            <div style={styles.cardButtons}>
              <button style={styles.viewBtn} onClick={() => navigate(`/schedule/${p.id}`)}>View Schedule</button>
              <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding:"30px", background:"#f0f4f8", minHeight:"100vh" },
  header: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"30px" },
  headerButtons: { display:"flex", gap:"10px" },
  addBtn: { padding:"10px 20px", background:"#2563eb", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
  logoutBtn: { padding:"10px 20px", background:"#ef4444", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:"20px" },
  card: { background:"white", padding:"20px", borderRadius:"12px", boxShadow:"0 2px 10px rgba(0,0,0,0.08)" },
  cardButtons: { display:"flex", gap:"10px", marginTop:"15px" },
  viewBtn: { padding:"8px 16px", background:"#10b981", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
  deleteBtn: { padding:"8px 16px", background:"#ef4444", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
};

export default PatientDashboard;