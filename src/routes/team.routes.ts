import express from "express";
import {
  createTeam,
  readManyTeams,
  readOneTeam,
  updateTeam,
  deleteTeam,
  readTeamsByOrganization,
  addCoachToTeam,
  removeCoachFromTeam,
  getTeamCoaches,
} from "../controllers/team.controller";

const router = express.Router();

router.post("/", createTeam);
router.get("/", readManyTeams);
router.get("/:id", readOneTeam);
router.get("/by-organization/:orgId", readTeamsByOrganization);
// router.get("/:teamId/coaches", getTeamCoaches);
router.put("/:id", updateTeam);
router.put("/:teamId/coaches/add/:userId", addCoachToTeam);
router.put("/:teamId/coaches/remove/:userId", removeCoachFromTeam);
router.delete("/:id", deleteTeam);

export default router;
