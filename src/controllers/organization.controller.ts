import { Request, Response } from "express";

import { prisma } from "../index";
import { User } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { updateData } from "../utils/updateHelper";
import { generateCode } from "../utils/generateInvCode";
import { addFullNameToUser } from '../utils/transformers';
import { IUser } from "../types/models";
import { addUserToProject, participationList, removeUserFromProject } from "../utils/projectUtils";
import { participationResponse, SeatResponse } from "../types/responses";
import { SerializeUser } from "../types/models";


export const createOrganization = async (req: Request, res: Response) => {
  const { name } = req.body;

  const ownerId = "b78b28b1-1c70-4cea-86d2-732b8106b33a"; // Temp
  //TODO: GET OWNERID FROM JWT?

  try {
    if (!name) {
      res.status(400).json({ message: "Invalid arguments used" });
    }

    const org = await prisma.organization.create({
      data: {
        name,
        owner: {
          connect: {
            id: ownerId,
          },
        },
        profile: {
          create: {
            logo: "",
            colors: "",
            introText: "",
          },
        },
        subscription: {
          create: {
            paymentInfo: "",
            seatLimit: 0,
          },
        },
      },
    });
    res.status(201).json({ message: org });
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        res
          .status(409)
          .json({ error: "Organization with that name already exists" });
      } else {
        console.log("Unknown errror");
        res.status(500).json({ message: "couldn't create org" });
      }
    }
  }
};

export const updateOrganization = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, ownerId } = req.body;

  //TODO: MIDDLEWARE TO CHECK AUTHENTICATION OF PERSON UPDATING

  try {
    const response = await updateData(id, { name, ownerId }, "organization");

    res.status(200).json({ message: response });
  } catch (error) {
    res.status(500).json({ message: "Unknown error" });
  }
};

export const deleteOrganization = async (req: Request, res: Response) => {
  const { id } = req.params;

  //TODO: MIDDLEWARE TO CHECK AUTHENTICATION OF PERSON UPDATING

  try {
    const response = await prisma.organization.delete({ where: { id } });
    console.log(response);
    res.status(200).json({ message: "Organization successfully deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
};

export const readOneOrganization = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { includeUsers, includeTeams, includeSeats } = req.query;

  try {
    const includeObj: any = {
      subscription: true,
      profile: true,
      owner: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true
        }
      }
    };

    if (includeSeats === "true") {
      includeObj.seats = true;
    }
    
    if (includeUsers === "true") {
      includeObj.users = {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          teams:true,
          orgCourse: true
        }
      };
      
      if (includeTeams === "true") {
        includeObj.users.include = { teams: true };
      }
    }

    const response = await prisma.organization.findUnique({
      where: { id },
      include: includeObj
    });
    console.log(response)
    res.status(200).json({ data: response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
};

export const readManyOrganizations = async (req: Request, res: Response) => {
  try {
    const response = await prisma.organization.findMany({
      include: { 
        subscription: true, 
        profile: true,
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      },
    });

    const transformedResponse = response.map(org => ({
      ...org,
      owner: addFullNameToUser(org.owner as User),
    }));

    res.status(200).json({ data: transformedResponse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
};

export const createInvitecode = async (req: Request, res: Response) => {
  const { orgId } = req.params;
  const { email } = req.body;

  if (!email) {
    res.status(400).json({ message: "Email is required." });
  }
  if (!orgId?.trim()) {
    res.status(400).json({ message: "Invalid or missing organization ID." });
  }

  let inviteCode = "";

  try {
    while (inviteCode === "") {
      const tempCode = generateCode(10);
      const findResponse = await prisma.invitationCode.findUnique({
        where: { code: tempCode },
      });
      if (!findResponse) inviteCode = tempCode;
    }
    const newInvite = await prisma.invitationCode.create({
      data: {
        email,
        code: inviteCode,
        organizationId: orgId,
      },
    });

    res.status(200).json({ newInvite });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const readInviteCodes = async (req: Request, res: Response) => {
  const { orgId } = req.params;
  try {
    const response = await prisma.invitationCode.findMany({
      where: { organizationId: orgId },
    });

    res.status(200).json({ message: response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
};

//For retrieving users in an association
export const getOrganizationUsers = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    const users = await prisma.user.findMany({
      where: {
        organizationId: orgId,
      },
      include: {
        teams: true, 
      },
    });
    const transformedUsers = users.map(user => addFullNameToUser(user));

    res.status(200).json({ data: transformedUsers });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Could not fetch users for organization." });
  }
};

//Seats

export const readManySeatsByOrg = async (req: Request, res: Response) => {
  const { orgId } = req.params;

  try {
    const response = await prisma.organization.findMany({
      where: { id: orgId },
      include: { seats: true },
    });

    res.status(200).json({ data: response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const readOneSeatByOrg = async (req: Request, res: Response) => {
  const { orgId, seatId } = req.params;

  try {
    const response = await prisma.organization.findUnique({
      where: { id: orgId },
      include: {
        seats: {
          where: { id: seatId },
        },
      },
    });

    if (!response || response.seats.length === 0) {
      res
        .status(404)
        .json({ message: "Seat not found for this organization." });
      return;
    }

    res.status(200).json({ data: response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateSeat = async (req: Request, res: Response) => {
  const { orgId, seatId } = req.params;
  const { userId } = req.body;

  try {
    const org = await prisma.organization.findUnique({
      where: { id: orgId },
      include: {
        seats: {
          where: { id: seatId },
        },
      },
    });

    const seat = org?.seats[0];

    if (!seat) {
      res.status(404).json({ message: "Seat not found for this organization" });
      return;
    }

    const updatedSeat: SeatResponse = await prisma.seat.update({
      where: { id: seatId },
      data: {
        user:
          userId === "" ? { disconnect: true } : { connect: { id: userId } },
      },
      include: { user: { include: { teams: {include: {courses: true}} }} },
    });

    const user = updatedSeat.user as IUser;
    
    if(user && user.teams) {
      user.teams.map((team) => {
        addUserToProject(user, team);
      })
    }

    res.status(200).json({ data: updatedSeat });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const removeSeatAndTeamSlotAndParticipation = async (req: Request, res: Response) => {
  const { orgId, seatId, teamId } = req.params;
  const { id } = req.body
  
  try {
    const org = await prisma.organization.findUnique({
      where: { id: orgId },
      include: {
        seats: {
          where: { id: seatId },
        },
      },
    });

    const seat = org?.seats[0];

    if (!seat) {
      res.status(404).json({ message: "Seat not found for this organization" });
      return;
    }
    // const removeSeat = await prisma.seat.delete({
    //   where: {id: seatId}
    // }) 
    const user = await prisma.user.findFirst({
      where: { id: id },
      include: {teams}
    })

    // if(removeSeat) {
      participationList(id).then((list) => {
        if(!list) return
        list.map((v) => {
          removeUserFromProject(v.id, v.projectId)
        })
      })
    // }
    res.status(200)
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Internal servar error"})
  }
}

