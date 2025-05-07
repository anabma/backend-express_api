import { Router } from "express";
import * as controller from "../controllers/learnifier.controller";
const router = Router();


router.post('/user', controller.createUser)
router.patch('/user', controller.updateUser)
router.get('/user', controller.getUser)
router.post('/user/participation', controller.getUserParticipations)
router.get('/user/awards', controller.getAwards)

router.get('/participation', controller.getParticipaiton)
router.post('/participation', controller.createParticipaiton)

router.get('/projects', controller.projectList)

export default router