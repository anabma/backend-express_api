import { Router } from "express";
import * as controller from "../controllers/gameformat.controller";
const router = Router();

router.get("/", controller.getGameFormats);
router.get("/:formatId", controller.getGameFormat);

export default router;