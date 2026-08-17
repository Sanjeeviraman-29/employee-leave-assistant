const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/balance/:employeeId", async (req, res) => {
    try {
        const employeeId = req.params.employeeId;

        const [rows] = await pool.query(
            `SELECT leave_type, balance
             FROM leave_balances
             WHERE employee_id = ?`,
            [employeeId]
        );

        const balance = {
            annual: 0,
            sick: 0,
            casual: 0
        };

        rows.forEach((row) => {
            const type = row.leave_type.toLowerCase();

            if (type === "annual") {
                balance.annual = row.balance;
            }

            if (type === "sick") {
                balance.sick = row.balance;
            }

            if (type === "casual") {
                balance.casual = row.balance;
            }
        });

        return res.status(200).json(balance);

    } catch (error) {
        console.error("Balance error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/requests/:employeeId", async (req, res) => {
    try {
        const employeeId = req.params.employeeId;

        const [rows] = await pool.query(
            `SELECT
                id,
                employee_id,
                leave_type,
                start_date,
                end_date,
                reason,
                status,
                created_at
             FROM leave_requests
             WHERE employee_id = ?
             ORDER BY created_at DESC`,
            [employeeId]
        );

        return res.status(200).json(rows);

    } catch (error) {
        console.error("Leave requests error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.post("/", async (req, res) => {
    try {
        const {
            employeeId,
            leaveType,
            startDate,
            endDate,
            reason
        } = req.body;

        if (
            !employeeId ||
            !leaveType ||
            !startDate ||
            !endDate
        ) {
            return res.status(400).json({
                message: "Employee ID, leave type, start date and end date are required"
            });
        }
        const validLeaveTypes = [
            "Annual",
            "Sick",
            "Casual"
        ];

        if (!validLeaveTypes.includes(leaveType)) {
            return res.status(400).json({
                message: "Invalid leave type"
            });
        }

        // Validate dates
        const start = new Date(startDate);
        const end = new Date(endDate);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return res.status(400).json({
                message: "Invalid date format"
            });
        }

        if (end < start) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        const millisecondsPerDay = 1000 * 60 * 60 * 24;

        const numberOfDays =
            Math.floor((end - start) / millisecondsPerDay) + 1;

        const [employeeRows] = await pool.query(
            `SELECT id
             FROM employees
             WHERE id = ?`,
            [employeeId]
        );

        if (employeeRows.length === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const [balanceRows] = await pool.query(
            `SELECT balance
             FROM leave_balances
             WHERE employee_id = ?
             AND leave_type = ?`,
            [employeeId, leaveType]
        );

        if (balanceRows.length === 0) {
            return res.status(404).json({
                message: "Leave balance not found"
            });
        }

        const currentBalance = balanceRows[0].balance;

        if (numberOfDays > currentBalance) {
            return res.status(400).json({
                message: "Insufficient leave balance",
                currentBalance,
                requestedDays: numberOfDays
            });
        }

        const [result] = await pool.query(
            `INSERT INTO leave_requests
                (employee_id, leave_type, start_date, end_date, reason, status)
             VALUES (?, ?, ?, ?, ?, 'Pending')`,
            [
                employeeId,
                leaveType,
                startDate,
                endDate,
                reason || null
            ]
        );

        return res.status(201).json({
            message: "Leave request submitted successfully",
            requestId: result.insertId,
            status: "Pending",
            requestedDays: numberOfDays
        });

    } catch (error) {
        console.error("Submit leave error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


module.exports = router;