import express from "express";
import { createClass } from "../controller/class.controller.js";

const router = express.Router();

// Create class
router.post("/create", createClass);

export default router;
