import { Router } from "express";
import * as controller from "../controllers/user.controller";
const router = Router();

router.get("/", controller.getUsers);
router.post("/", controller.createUser);
router.get("/:userId", controller.getUser);
router.put("/:userId", controller.updateUser);
router.delete("/:userId", controller.deleteUser);
router.post("/:inviteCode", controller.createUserWithInviteCode);
router.post("/:userId/documents", controller.uploadDocument);
router.get("/:userId/documents", controller.getDocuments);

export default router;
