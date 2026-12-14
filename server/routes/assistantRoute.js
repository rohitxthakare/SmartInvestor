import express from "express";
import { generate } from "../controllers/assistantController.js";

const assistantRouter = express.Router();

assistantRouter.post("/", generate);

export default assistantRouter;