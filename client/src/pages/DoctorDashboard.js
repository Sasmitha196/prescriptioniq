import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const [patients, setPatients] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/prescriptions/all`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => setPatients(res.data))
    .catch((err) => console.log(err));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>🩺 Doctor Dashboard — {user.name}</h2>
        <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </div>

      <div style={styles.grid}>
        {patients.length === 0 && <p>No prescriptions found.</p>}
        {patients.map((p) => (
          <div key={p.id} style={styles.card}>
            <h3>Patient ID: {p.patient_id}</h3>
            <p>📅 Issued: {p.date_issued}</p>
            <p>👨‍⚕️ Doctor: {p.doctor_name}</p>
            <p>📝 {p.notes}</p>
            <button style={styles.viewBtn} onClick={() => navigate(`/schedule/${p.id}`)}>
              View Medicine Schedule
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding:"30px", background:"#f0f4f8", minHeight:"100vh" },
  header: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"30px" },
  logoutBtn: { padding:"10px 20px", background:"#ef4444", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:"20px" },
  card: { background:"white", padding:"20px", borderRadius:"12px", boxShadow:"0 2px 10px rgba(0,0,0,0.08)" },
  viewBtn: { padding:"8px 16px", background:"#2563eb", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", marginTop:"10px" },
};

export default DoctorDashboard;