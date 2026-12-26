import express from "express";
import {
    uploadResume,
    getApplicationResume
} from "../controllers/resumeController.js";import upload from "../middleware/uploadMiddleware.js";

import {
    verifyToken,
    authorizeRole
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
    "/application/:id",
    verifyToken,
    authorizeRole("recruiter"),
    getApplicationResume
);

router.post(
    "/upload",
    verifyToken,
    authorizeRole("job_seeker"),
    upload.single("resume"),
    uploadResume
);

router.use((error, req, res, next) => {
    res.status(400).json({
        message: error.message
    });
});

export default router;