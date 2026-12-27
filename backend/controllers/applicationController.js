import db from "../config/database.js";

// Apply for a job
export const applyForJob = async (req, res) => {
    try {
        const { job_id } = req.body;

        if (!job_id) {
            return res.status(400).json({
                message: "Job ID is required"
            });
        }

        // Check whether the job exists and is active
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

        const profile = await db.query(
            `SELECT resume_url
            FROM job_seeker_profiles
            WHERE user_id = $1`,
            [req.user.id]
        );

        const resume_url = profile.rows[0]?.resume_url;

        if (!resume_url) {
            return res.status(400).json({
                message: "Please upload your resume before applying"
            });
        }
        // Insert application
        const result = await db.query(
            `INSERT INTO applications
             (job_id, seeker_id, resume_url)
             VALUES ($1, $2, $3)
             ON CONFLICT (job_id, seeker_id) DO NOTHING
             RETURNING *`,
            [job_id, req.user.id, resume_url || null]
        );

        if (result.rows.length === 0) {
            return res.status(409).json({
                message: "You have already applied for this job"
            });
        }

        res.status(201).json({
            message: "Application submitted successfully",
            application: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to submit application"
        });
    }
};


// Get job seeker's applications
export const getMyApplications = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT
                applications.*,
                jobs.title,
                jobs.location,
                companies.company_name
             FROM applications
             JOIN jobs ON applications.job_id = jobs.id
             JOIN companies ON jobs.company_id = companies.id
             WHERE applications.seeker_id = $1
             ORDER BY applications.applied_at DESC`,
            [req.user.id]
        );

        res.json({
            applications: result.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch applications"
        });
    }
};


// Get applications for recruiter's jobs
export const getRecruiterApplications = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT
                applications.id AS application_id,
                applications.status,
                applications.resume_url,
                applications.applied_at,
                users.id AS seeker_id,
                users.name AS candidate_name,
                users.email AS candidate_email,
                jobs.title AS job_title,
                companies.company_name
            FROM applications
            JOIN jobs ON applications.job_id = jobs.id
            JOIN companies ON jobs.company_id = companies.id
            JOIN users ON applications.seeker_id = users.id
            WHERE companies.recruiter_id = $1
            ORDER BY applications.applied_at DESC`,
            [req.user.id]
        );

        res.json({
            totalApplications: result.rows.length,
            applications: result.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch recruiter applications"
        });
    }
};

// Update application status
export const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const { id } = req.params;

        const allowedStatuses = [
            "pending",
            "shortlisted",
            "rejected",
            "selected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        const result = await db.query(
            `WITH updated AS (
                UPDATE applications AS a
                SET status = $1
                FROM jobs AS j, companies AS c
                WHERE a.id = $2
                AND a.job_id = j.id
                AND j.company_id = c.id
                AND c.recruiter_id = $3
                RETURNING a.*, j.title
            ),
            notified AS (
                INSERT INTO notifications (user_id, message)
                SELECT seeker_id,
                    'Your application for ' || title ||
                    ' is now ' || status
                FROM updated
                RETURNING id
            )
            SELECT * FROM updated`,
            [status, id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Application not found or unauthorized"
            });
        }

        res.json({
            message: "Application status updated successfully",
            application: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to update application status"
        });
    }
};