
import db from "../config/database.js";

// Create or update job seeker profile
export const saveProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            phone,
            location,
            education,
            skills,
            experience
        } = req.body;

        if (req.user.role !== "job_seeker") {
            return res.status(403).json({
                message: "Only job seekers can update this profile"
            });
        }

        const result = await db.query(
            `INSERT INTO job_seeker_profiles
            (user_id, phone, location, education, skills, experience)
            VALUES ($1, $2, $3, $4, $5, $6)
            ON CONFLICT (user_id)
            DO UPDATE SET
                phone = EXCLUDED.phone,
                location = EXCLUDED.location,
                education = EXCLUDED.education,
                skills = EXCLUDED.skills,
                experience = EXCLUDED.experience,
                updated_at = NOW()
            RETURNING *`,
            [
                userId,
                phone,
                location,
                education,
                skills,
                experience
            ]
        );

        res.json({
            message: "Profile saved successfully",
            profile: result.rows[0]
        });

    } catch (error) {
        console.error("Profile Error:", error.message);

        res.status(500).json({
            message: "Unable to save profile"
        });
    }
};


// Get job seeker profile
export const getProfile = async (req, res) => {
    try {
        if (req.user.role !== "job_seeker") {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const result = await db.query(
            `SELECT u.name, u.email, p.*
             FROM users u
             LEFT JOIN job_seeker_profiles p
             ON u.id = p.user_id
             WHERE u.id = $1`,
            [req.user.id]
        );

        res.json({
            profile: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to fetch profile"
        });
    }
};
