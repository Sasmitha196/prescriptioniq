import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Schedule() {
  const [medicines, setMedicines] = useState([]);
  const { prescriptionId } = useParams();
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    axios.get(`http://localhost:5000/api/medicines/${prescriptionId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => setMedicines(res.data));
  }, []);

  const markTaken = async (id) => {
    await axios.put(`http://localhost:5000/api/medicines/${id}/taken`,
      { date: today },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Marked as taken!");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>📋 Medicine Schedule</h2>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>
      </div>

      {medicines.length === 0 && <p>No medicines added yet.</p>}

      <div style={styles.grid}>
        {medicines.map((med) => (
          <div key={med.id} style={styles.card}>
            <h3>💊 {med.name}</h3>
            <p>Dosage: {med.dosage}</p>
            <div style={styles.schedule}>
              {med.morning ? <span style={styles.tag}>🌅 Morning</span> : null}
              {med.afternoon ? <span style={styles.tag}>☀️ Afternoon</span> : null}
              {med.night ? <span style={styles.tag}>🌙 Night</span> : null}
            </div>
            <p style={styles.date}>📅 {med.start_date} → {med.end_date}</p>
            <button style={styles.takenBtn} onClick={() => markTaken(med.id)}>
              ✅ Mark as Taken Today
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
  backBtn: { padding:"10px 20px", background:"#6b7280", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))", gap:"20px" },
  card: { background:"white", padding:"20px", borderRadius:"12px", boxShadow:"0 2px 10px rgba(0,0,0,0.08)" },
  schedule: { display:"flex", gap:"8px", flexWrap:"wrap", margin:"10px 0" },
  tag: { background:"#dbeafe", color:"#1d4ed8", padding:"4px 10px", borderRadius:"20px", fontSize:"13px" },
  date: { color:"#6b7280", fontSize:"13px" },
  takenBtn: { padding:"8px 16px", background:"#10b981", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", marginTop:"10px", width:"100%" },
};

export default Schedule;