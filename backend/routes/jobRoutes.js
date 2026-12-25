import express from "express";
import {
    createJob,
    getMyJobs,
    getAllJobs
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
export default router;