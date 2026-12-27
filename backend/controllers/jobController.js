import db from "../config/database.js";

// Create a job
export const createJob = async (req, res) => {
    try {
        const {
            company_id,
            title,
            description,
            location,
            salary,
            skills
        } = req.body;

        if (!company_id || !title || !description) {
            return res.status(400).json({
                message: "Company, title and description are required"
            });
        }

        // Verify that the company belongs to this recruiter
        const company = await db.query(
            `SELECT id FROM companies
             WHERE id = $1 AND recruiter_id = $2`,
            [company_id, req.user.id]
        );

        if (company.rows.length === 0) {
            return res.status(403).json({
                message: "You are not authorized to use this company"
            });
        }

        const result = await db.query(
            `INSERT INTO jobs
            (company_id, title, description, location, salary, skills)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                company_id,
                title,
                description,
                location || null,
                salary || null,
                skills || null
            ]
        );

        res.status(201).json({
            message: "Job posted successfully",
            job: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to post job"
        });
    }
};

// Get recruiter's jobs
export const getMyJobs = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT jobs.*, companies.company_name
             FROM jobs
             JOIN companies ON jobs.company_id = companies.id
             WHERE companies.recruiter_id = $1
             ORDER BY jobs.created_at DESC`,
            [req.user.id]
        );

        res.json({
            jobs: result.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch jobs"
        });
    }
};


// Get all active jobs (Public Job Search)
export const getAllJobs = async (req, res) => {
    try {
        const { search, location } = req.query;

        let query = `
            SELECT
                jobs.id,
                jobs.title,
                jobs.description,
                jobs.location,
                jobs.salary,
                jobs.skills,
                jobs.created_at,
                companies.company_name
            FROM jobs
            JOIN companies
                ON jobs.company_id = companies.id
            WHERE jobs.status = 'active'
        `;

        const values = [];
        let count = 1;

        if (search) {
            query += ` AND (
                jobs.title ILIKE $${count}
                OR jobs.skills ILIKE $${count}
                OR companies.company_name ILIKE $${count}
            )`;
            values.push(`%${search}%`);
            count++;
        }

        if (location) {
            query += ` AND jobs.location ILIKE $${count}`;
            values.push(`%${location}%`);
            count++;
        }

        query += ` ORDER BY jobs.created_at DESC`;

        const result = await db.query(query, values);

        res.status(200).json({
            totalJobs: result.rows.length,
            jobs: result.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch jobs"
        });
    }
};


export const updateJob = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            location,
            salary,
            skills
        } = req.body;

        const result = await db.query(
            `UPDATE jobs AS j
             SET
                title = COALESCE($1, j.title),
                description = COALESCE($2, j.description),
                location = COALESCE($3, j.location),
                salary = COALESCE($4, j.salary),
                skills = COALESCE($5, j.skills)
             FROM companies AS c
             WHERE j.id = $6
             AND j.company_id = c.id
             AND c.recruiter_id = $7
             RETURNING j.*`,
            [
                title,
                description,
                location,
                salary,
                skills,
                id,
                req.user.id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Job not found or unauthorized"
            });
        }

        res.json({
            message: "Job updated successfully",
            job: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to update job"
        });
    }
};

export const updateJobStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["active", "closed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid job status"
            });
        }

        const result = await db.query(
            `UPDATE jobs AS j
             SET status = $1
             FROM companies AS c
             WHERE j.id = $2
             AND j.company_id = c.id
             AND c.recruiter_id = $3
             RETURNING j.*`,
            [status, id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Job not found or unauthorized"
            });
        }

        res.json({
            message: "Job status updated successfully",
            job: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to update job status"
        });
    }
};