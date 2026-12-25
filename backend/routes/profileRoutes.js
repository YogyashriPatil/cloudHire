
import express from "express";

import {
    saveProfile,
    getProfile
} from "../controllers/profileController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, saveProfile);
router.get("/", verifyToken, getProfile);

export default router;
