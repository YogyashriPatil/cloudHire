import express from "express";

import {
    saveJob,
    getSavedJobs,
    removeSavedJob
} from "../controllers/savedJobController.js";

import {
    verifyToken,
    authorizeRole
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyToken, authorizeRole("job_seeker"));

router.post("/", saveJob);
router.get("/", getSavedJobs);
router.delete("/:jobId", removeSavedJob);

export default router;