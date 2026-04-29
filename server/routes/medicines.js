const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/authMiddleware");

router.get("/:prescriptionId", auth, (req, res) => {
  db.query("SELECT * FROM medicines WHERE prescription_id = ?",
  [req.params.prescriptionId], (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching" });
    res.json(results);
  });
});

router.post("/", auth, (req, res) => {
  const { prescription_id, name, dosage, morning, afternoon, night, start_date, end_date } = req.body;
  const sql = "INSERT INTO medicines (prescription_id, name, dosage, morning, afternoon, night, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
  db.query(sql, [prescription_id, name, dosage, morning, afternoon, night, start_date, end_date], (err, result) => {
    if (err) return res.status(500).json({ message: "Error adding" });
    res.json({ message: "Medicine added", id: result.insertId });
  });
});

router.put("/:id/taken", auth, (req, res) => {
  const { date } = req.body;
  const checkSql = "SELECT * FROM daily_logs WHERE medicine_id = ? AND date = ?";
  db.query(checkSql, [req.params.id, date], (err, results) => {
    if (results.length > 0) {
      db.query("UPDATE daily_logs SET taken = 1 WHERE medicine_id = ? AND date = ?",
      [req.params.id, date], () => res.json({ message: "Marked as taken" }));
    } else {
      db.query("INSERT INTO daily_logs (medicine_id, date, taken) VALUES (?, ?, 1)",
      [req.params.id, date], () => res.json({ message: "Marked as taken" }));
    }
  });
});

module.exports = router;