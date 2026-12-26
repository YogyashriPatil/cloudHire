import db from "../config/database.js";

// Save a job
export const saveJob = async (req, res) => {
    try {
        const { job_id } = req.body;

        if (!job_id) {
            return res.status(400).json({
                message: "Job ID is required"
            });
        }

        const job = await db.query(
            `SELECT id FROM jobs
             WHERE id = $1 AND status = 'active'`,
            [job_id]
        );

        if (job.rows.length === 0) {
            return res.status(404).json({
                message: "Job not found or inactive"
            });
        }

        const result = await db.query(
            `INSERT INTO saved_jobs (user_id, job_id)
             VALUES ($1, $2)
             ON CONFLICT (user_id, job_id) DO NOTHING
             RETURNING *`,
            [req.user.id, job_id]
        );

        if (result.rows.length === 0) {
            return res.status(409).json({
                message: "Job already saved"
            });
        }

        res.status(201).json({
            message: "Job saved successfully",
            savedJob: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to save job"
        });
    }
};

// Get saved jobs
export const getSavedJobs = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT
                saved_jobs.id AS saved_id,
                jobs.*,
                companies.company_name
             FROM saved_jobs
             JOIN jobs ON saved_jobs.job_id = jobs.id
             JOIN companies ON jobs.company_id = companies.id
             WHERE saved_jobs.user_id = $1
             ORDER BY saved_jobs.id DESC`,
            [req.user.id]
        );

        res.json({
            totalSavedJobs: result.rows.length,
            jobs: result.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch saved jobs"
        });
    }
};

// Remove a saved job
export const removeSavedJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        const result = await db.query(
            `DELETE FROM saved_jobs
             WHERE user_id = $1 AND job_id = $2
             RETURNING *`,
            [req.user.id, jobId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Saved job not found"
            });
        }

        res.json({
            message: "Saved job removed successfully"
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to remove saved job"
        });
    }
};