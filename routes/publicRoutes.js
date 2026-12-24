import express from "express";

import { getPublicWebsite } from "../controllers/publicController.js";

const router = express.Router();

router.get("/site/:slug", getPublicWebsite);

export default router;
