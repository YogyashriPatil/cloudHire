import express from "express";

import {
    applyForJob,
    getMyApplications,
    getRecruiterApplications,
    updateApplicationStatus
} from "../controllers/applicationController.js";

import {
    verifyToken,
    authorizeRole
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    verifyToken,
    authorizeRole("job_seeker"),
    applyForJob
);

router.get(
    "/my-applications",
    verifyToken,
    authorizeRole("job_seeker"),
    getMyApplications
);
// Recruiter routes
router.get(
    "/recruiter",
    verifyToken,
    authorizeRole("recruiter"),
    getRecruiterApplications
);

router.patch(
    "/:id/status",
    verifyToken,
    authorizeRole("recruiter"),
    updateApplicationStatus
);
export default router;