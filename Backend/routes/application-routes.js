import express from "express"
import { creaeteApplication } from "../controllers/application.js";
const router=express.Router();


router.post("/application",creaeteApplication);

export default router;