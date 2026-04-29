import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AddPrescription from "./pages/AddPrescription";
import Schedule from "./pages/Schedule";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/add-prescription" element={<AddPrescription />} />
        <Route path="/schedule/:prescriptionId" element={<Schedule />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;