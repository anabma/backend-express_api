import { Router } from "express";
import * as controller from "../controllers/test.controller";
const router = Router();

router.get("/user", controller.getUser);
router.get("/admin", controller.getAdmin);
router.get("/superadmin", controller.getSuperAdmin);


export default router;