import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data));
      if (res.data.role === "doctor") navigate("/doctor");
      else navigate("/patient");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>💊 PrescriptionIQ</h2>
        <h3 style={styles.subtitle}>Login</h3>
        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button style={styles.button} onClick={handleLogin}>Login</button>
        <p style={styles.link}>Don't have an account? <Link to="/register">Register</Link></p>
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

export default Login;