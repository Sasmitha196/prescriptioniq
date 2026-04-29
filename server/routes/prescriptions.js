const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/authMiddleware");

router.get("/:userId", auth, (req, res) => {
  db.query("SELECT * FROM prescriptions WHERE patient_id = ?", 
  [req.params.userId], (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching" });
    res.json(results);
  });
});

router.post("/", auth, (req, res) => {
  const { patient_id, doctor_name, date_issued, notes } = req.body;
  const sql = "INSERT INTO prescriptions (patient_id, doctor_name, date_issued, notes) VALUES (?, ?, ?, ?)";
  db.query(sql, [patient_id, doctor_name, date_issued, notes], (err, result) => {
    if (err) return res.status(500).json({ message: "Error adding" });
    res.json({ message: "Prescription added", id: result.insertId });
  });
});

router.delete("/:id", auth, (req, res) => {
  db.query("DELETE FROM prescriptions WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting" });
    res.json({ message: "Deleted successfully" });
  });
});

router.get("/all", auth, (req, res) => {
  db.query("SELECT * FROM prescriptions", (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching" });
    res.json(results);
  });
});

module.exports = router;