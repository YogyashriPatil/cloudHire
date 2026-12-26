import supabase from "../config/supabase.js";
import db from "../config/database.js";
import { randomUUID } from "node:crypto";

export const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Resume file is required"
            });
        }

        // Basic PDF signature validation
        if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
            return res.status(400).json({
                message: "Invalid PDF file"
            });
        }

        const filePath = `${req.user.id}/${randomUUID()}.pdf`;

        const { error } = await supabase.storage
            .from(process.env.SUPABASE_STORAGE_BUCKET)
            .upload(filePath, req.file.buffer, {
                contentType: "application/pdf",
                upsert: false
            });

        if (error) {
            throw error;
        }

        try {
            await db.query(
                `INSERT INTO job_seeker_profiles
                (user_id, resume_url)
                VALUES ($1, $2)
                ON CONFLICT (user_id)
                DO UPDATE SET
                    resume_url = EXCLUDED.resume_url,
                    updated_at = NOW()`,
                [req.user.id, filePath]
            );
        } catch (dbError) {
            await supabase.storage
                .from(process.env.SUPABASE_STORAGE_BUCKET)
                .remove([filePath]);

            throw dbError;
        }

        res.status(201).json({
            message: "Resume uploaded successfully",
            resume_path: filePath
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to upload resume"
        });
    }
};

export const getApplicationResume = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            `SELECT applications.resume_url
             FROM applications
             JOIN jobs ON applications.job_id = jobs.id
             JOIN companies ON jobs.company_id = companies.id
             WHERE applications.id = $1
             AND companies.recruiter_id = $2`,
            [id, req.user.id]
        );

        if (!result.rows.length || !result.rows[0].resume_url) {
            return res.status(404).json({
                message: "Resume not found or unauthorized"
            });
        }

        const { data, error } = await supabase.storage
            .from(process.env.SUPABASE_STORAGE_BUCKET)
            .createSignedUrl(
                result.rows[0].resume_url,
                300
            );

        if (error) {
            throw error;
        }

        res.json({
            message: "Resume access granted",
            resume_url: data.signedUrl,
            expires_in: 300
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to access resume"
        });
    }
};