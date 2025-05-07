import { Request, Response } from "express";
import { prisma } from "../index";
import { getGameFormatByBirthYear } from "../utils/calculateTeamFormat";

export const createTeam = async (req: Request, res: Response) => {
  const { year, gender, coaches, organizationId } = req.body;

  try {

    const gameFormat = await getGameFormatByBirthYear(year)

    if (!gameFormat) {
      res.status(400).json({ error: "No game format found for the given birth year" });
      return
    }

    const newTeam = await prisma.team.create({
      data: {
        year,
        gender,
        coaches: {
          connect: coaches?.map((id: string) => ({ id })),
        },
        organizationId,
        gameFormatId: gameFormat?.id
      },
    });
    res.status(201).json({ data: {
      ...newTeam,
      format: await getGameFormatByBirthYear(year)
    } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const readManyTeams = async (req: Request, res: Response) => {
  try {
    const { org } = req.query;
    const where = org ? { organizationId: org as string } : {};
    
    const teams = await prisma.team.findMany({
      where,
      include: { coaches: true },
    });

    const teamsWithFormat = await Promise.all(
      teams.map(async team => ({
        ...team,
        format: await getGameFormatByBirthYear(team.year)
      }))
    );

    res.status(200).json({ data: teamsWithFormat });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getCoursesByTeam = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const courseResponse = await prisma.team.findUnique({
      where: { id: id },
      include: { courses: true },
    });

    if (!courseResponse) {
      res.status(404).json({ error: "Team not found" });
    }

    res.status(200).json({ data: courseResponse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const readOneTeam = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const team = await prisma.team.findUnique({
      where: { id },
      include: { gameFormat: { select: { name: true } } },
    });

    if (!team) {
      res.status(404).json({ error: "Team not found" });
      return;
    }
    res.status(200).json({ data: {
      ...team,
    } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const readTeamsByOrganization = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    const teams = await prisma.team.findMany({
      where: { organizationId: orgId },
      include: { coaches: true },
    });

    const teamsWithFormat = await Promise.all(
      teams.map(async team => ({
        ...team,
        format: await getGameFormatByBirthYear(team.year)
      }))
    );

    res.status(200).json({ data: teamsWithFormat });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateTeam = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { year, coaches } = req.body;

  try {
    const team = await prisma.team.update({
      where: { id },
      data: {
        year,
        coaches: {
          set: coaches?.map((id: string) => ({ id })),
        },
      },
    });
    res.status(200).json({ data: team });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteTeam = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.team.delete({ where: { id } });
    res.status(200).json({ message: "Team deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getTeamCoaches = async (req: Request, res: Response) => {
  const { teamId } = req.params;

  try {
    const team = await prisma.team.findUnique({
      where: { id: teamId },
      include: {
        coaches: true
      }
    });

    if (!team) {
      return res.status(404).json({ error: "Team not found" });
    }

    res.status(200).json({ coaches: team.coaches });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};


export const addCoachToTeam = async (req: Request, res: Response) => {
  const { teamId, userId } = req.params;

  try {
    const updatedTeam = await prisma.team.update({
      where: { id: teamId },
      data: {
        coaches: {
          connect: { id: userId }
        }
      },
      include: { coaches: true }
    });

    res.status(200).json({
      data: updatedTeam,
      message: "Coach added to team",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const removeCoachFromTeam = async (req: Request, res: Response) => {
  const { teamId, userId } = req.params;

  try {
    const updatedTeam = await prisma.team.update({
      where: { id: teamId },
      data: {
        coaches: {
          disconnect: { id: userId }
        }
      },
      include: { coaches: true }
    });

    res.status(200).json({
      data: updatedTeam,
      message: "Coach removed from team",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};


