import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddPrescription() {
  const [form, setForm] = useState({ doctor_name: "", date_issued: "", notes: "" });
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", morning: false, afternoon: false, night: false, start_date: "", end_date: "" }]);
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/prescriptions", {
        ...form, patient_id: user.id
      }, { headers: { Authorization: `Bearer ${token}` } });

      const prescriptionId = res.data.id;

      for (const med of medicines) {
        await axios.post("http://localhost:5000/api/medicines", {
          ...med, prescription_id: prescriptionId
        }, { headers: { Authorization: `Bearer ${token}` } });
      }

      alert("Prescription added!");
      navigate("/patient");
    } catch (err) {
      alert("Error adding prescription");
    }
  };

  const updateMed = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Add Prescription</h2>
        <input style={styles.input} placeholder="Doctor Name" onChange={(e) => setForm({ ...form, doctor_name: e.target.value })} />
        <input style={styles.input} type="date" onChange={(e) => setForm({ ...form, date_issued: e.target.value })} />
        <textarea style={styles.input} placeholder="Notes" onChange={(e) => setForm({ ...form, notes: e.target.value })} />

        <h3>Medicines</h3>
        {medicines.map((med, i) => (
          <div key={i} style={styles.medBox}>
            <input style={styles.input} placeholder="Medicine Name" onChange={(e) => updateMed(i, "name", e.target.value)} />
            <input style={styles.input} placeholder="Dosage (e.g. 500mg)" onChange={(e) => updateMed(i, "dosage", e.target.value)} />
            <div style={styles.checkRow}>
              <label><input type="checkbox" onChange={(e) => updateMed(i, "morning", e.target.checked)} /> Morning</label>
              <label><input type="checkbox" onChange={(e) => updateMed(i, "afternoon", e.target.checked)} /> Afternoon</label>
              <label><input type="checkbox" onChange={(e) => updateMed(i, "night", e.target.checked)} /> Night</label>
            </div>
            <input style={styles.input} type="date" placeholder="Start Date" onChange={(e) => updateMed(i, "start_date", e.target.value)} />
            <input style={styles.input} type="date" placeholder="End Date" onChange={(e) => updateMed(i, "end_date", e.target.value)} />
          </div>
        ))}

        <button style={styles.addMedBtn} onClick={() => setMedicines([...medicines, { name: "", dosage: "", morning: false, afternoon: false, night: false, start_date: "", end_date: "" }])}>
          + Add Another Medicine
        </button>
        <button style={styles.button} onClick={handleSubmit}>Save Prescription</button>
        <button style={styles.cancelBtn} onClick={() => navigate("/patient")}>Cancel</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", justifyContent:"center", padding:"30px", background:"#f0f4f8", minHeight:"100vh" },
  box: { background:"white", padding:"30px", borderRadius:"12px", boxShadow:"0 4px 20px rgba(0,0,0,0.1)", width:"500px", display:"flex", flexDirection:"column", gap:"12px" },
  title: { textAlign:"center", color:"#2563eb" },
  input: { padding:"10px", borderRadius:"8px", border:"1px solid #ddd", fontSize:"14px", width:"100%", boxSizing:"border-box" },
  medBox: { background:"#f8fafc", padding:"15px", borderRadius:"8px", display:"flex", flexDirection:"column", gap:"10px" },
  checkRow: { display:"flex", gap:"20px", fontSize:"14px" },
  addMedBtn: { padding:"10px", background:"#10b981", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
  button: { padding:"12px", background:"#2563eb", color:"white", border:"none", borderRadius:"8px", fontSize:"16px", cursor:"pointer" },
  cancelBtn: { padding:"10px", background:"#6b7280", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" },
};

export default AddPrescription;