import express from "express";
import {
    createJob,
    getMyJobs,
    getAllJobs,
    updateJob,
    updateJobStatus
} from "../controllers/jobController.js";
import {
    verifyToken,
    authorizeRole
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    verifyToken,
    authorizeRole("recruiter"),
    createJob
);

router.get(
    "/my-jobs",
    verifyToken,
    authorizeRole("recruiter"),
    getMyJobs
);
// Public job search
router.get("/", getAllJobs);

router.patch(
    "/:id",
    verifyToken,
    authorizeRole("recruiter"),
    updateJob
);

router.patch(
    "/:id/status",
    verifyToken,
    authorizeRole("recruiter"),
    updateJobStatus
);
export default router;