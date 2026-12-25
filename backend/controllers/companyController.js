import db from "../config/database.js";

// Create company
export const createCompany = async (req, res) => {
    try {
        const { company_name, description, website } = req.body;

        if (!company_name) {
            return res.status(400).json({
                message: "Company name is required"
            });
        }

        const result = await db.query(
            `INSERT INTO companies
            (recruiter_id, company_name, description, website)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [
                req.user.id,
                company_name,
                description || null,
                website || null
            ]
        );

        res.status(201).json({
            message: "Company created successfully",
            company: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to create company"
        });
    }
};

// Get recruiter's companies
export const getCompanies = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT * FROM companies
             WHERE recruiter_id = $1
             ORDER BY created_at DESC`,
            [req.user.id]
        );

        res.json({
            companies: result.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch companies"
        });
    }
};