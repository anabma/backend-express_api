import { Router } from "express";
import { userController } from "../controllers/user.controller";

const router = Router();

// User routes
router.post("/", userController.create);
router.get("/", userController.getAll);
router.get("/:userId", userController.getById);
<<<<<<< HEAD
router.put("/:userId", userController.update);
=======
router.put("/", userController.update);
>>>>>>> 0b3dedfec3d909d8004d7357a172db56ff52ae1e
router.delete("/:userId", userController.delete);

// Invite routes
router.put("/invite/:inviteCode", userController.updateWithInviteCode);

export default router;
