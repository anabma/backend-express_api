import express from "express";
import {
  createTeam,
  readManyTeams,
  readOneTeam,
  updateTeam,
  deleteTeam,
  readTeamsByOrganization,
} from "../controllers/team.controller";

const router = express.Router();

router.post("/", createTeam);
router.get("/", readManyTeams);
router.get("/:id", readOneTeam);
router.get("/by-organization/:orgId", readTeamsByOrganization);
router.put("/:id", updateTeam);
router.delete("/:id", deleteTeam);

export default router;
