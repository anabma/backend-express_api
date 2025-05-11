import { Router } from "express";
import { learnifyController } from "../controllers/learnifier.controller";
const router = Router();


router.post('/user', learnifyController.createUser)
router.patch('/user', learnifyController.updateUser)
router.get('/user', learnifyController.getUser)
router.post('/user/participation', learnifyController.getUserParticipations)
router.get('/user/awards', learnifyController.getAwards)

router.get('/participation', learnifyController.getParticipaiton)
router.post('/participation', learnifyController.createParticipaiton)

router.get('/projects', learnifyController.projectList)

export default router