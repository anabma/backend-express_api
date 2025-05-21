import { Router } from "express";
import { userController } from "../controllers/user.controller";

const router = Router();

// User routes
router.post("/", userController.create);
router.get("/", userController.getAll);
router.get("/:userId", userController.getById);
router.get("/me", userController.getUserData);
router.put("/:userId", userController.update);
router.delete("/:userId", userController.delete);

// Invite routes
router.post("/invite/:inviteCode", userController.createWithInviteCode);

export default router;
