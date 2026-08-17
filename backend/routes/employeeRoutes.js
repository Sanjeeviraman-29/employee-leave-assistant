const express = require("express");
const pool = require("../config/db");

const router = express.Router();


router.get("/:id", async (req, res) => {
    try {
        const employeeId = req.params.id;

        const [rows] = await pool.query(
            `SELECT id, name, email, department, role
             FROM employees
             WHERE id = ?`,
            [employeeId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json(rows[0]);

    } catch (error) {
        console.error("Employee error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

module.exports = router;