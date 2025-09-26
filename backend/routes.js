import express from "express";
import db from "./db.js";
const router = express.Router();

// GET all employees
router.get("/employees", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new employee
router.post("/employees", async (req, res) => {
  const { name, position, salary } = req.body;
  if (!name || !position || salary == null) {
    return res.status(400).json({ error: "All fields are required" });
  }
  try {
    const [result] = await db.query(
      "INSERT INTO employees (name, position, salary) VALUES (?, ?, ?)",
      [name, position, salary]
    );
    res.json({ id: result.insertId, message: "Employee added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE employee
router.delete("/employees/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM employees WHERE id = ?", [id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Not found" });
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
