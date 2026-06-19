import { Router } from "express";
import { createEnquiry } from "../controllers/enquiryController";

const router = Router();

router.post("/enquiry", createEnquiry);

export default router;
