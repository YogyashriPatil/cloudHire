import express from "express";
import {
    createCompany,
    getCompanies
} from "../controllers/companyController.js";

import {
    verifyToken,
    authorizeRole
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    verifyToken,
    authorizeRole("recruiter"),
    createCompany
);

router.get(
    "/",
    verifyToken,
    authorizeRole("recruiter"),
    getCompanies
);

export default router;