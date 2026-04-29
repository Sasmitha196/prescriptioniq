import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient" });
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registered successfully!");
      navigate("/");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>💊 PrescriptionIQ</h2>
        <h3 style={styles.subtitle}>Register</h3>
        <input
          style={styles.input}
          placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          style={styles.input}
          placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <select
          style={styles.input}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
        <button style={styles.button} onClick={handleRegister}>Register</button>
        <p style={styles.link}>Already have an account? <Link to="/">Login</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", background:"#f0f4f8" },
  box: { background:"white", padding:"40px", borderRadius:"12px", boxShadow:"0 4px 20px rgba(0,0,0,0.1)", width:"350px", display:"flex", flexDirection:"column", gap:"15px" },
  title: { textAlign:"center", color:"#2563eb", margin:0 },
  subtitle: { textAlign:"center", color:"#555", margin:0 },
  input: { padding:"12px", borderRadius:"8px", border:"1px solid #ddd", fontSize:"14px" },
  button: { padding:"12px", background:"#2563eb", color:"white", border:"none", borderRadius:"8px", fontSize:"16px", cursor:"pointer" },
  link: { textAlign:"center", fontSize:"13px" }
};

export default Register;