import express from "express";
import { getOpps } from "../controllers/oppController.js";

const oppRouter = express.Router();

oppRouter.get("/", getOpps);

export default oppRouter;