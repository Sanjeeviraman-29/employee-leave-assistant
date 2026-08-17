const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const [rows] = await pool.query(
            `SELECT id, name, email, password, department, role
             FROM employees
             WHERE email = ?`,
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const employee = rows[0];

        if (password !== employee.password) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        return res.status(200).json({
            message: "Login successful",
            employee: {
                id: employee.id,
                name: employee.name,
                email: employee.email,
                department: employee.department,
                role: employee.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

module.exports = router;