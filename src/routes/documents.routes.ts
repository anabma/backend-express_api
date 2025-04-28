import express from "express";
import {getDocuments} from "../controllers/documents.controller"

const router = express.Router()

router.get("/", getDocuments)

export default router;