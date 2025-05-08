import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { addUserToProject } from "../utils/projectUtils";
import { IUser } from "../types/models";
import { SeatResponse } from "../types/responses";
import { participationList, removeUserFromProject } from "../utils/projectUtils";

// Functions:
// GET BY ORGANIZATION
// GET BY ID
// UPDATE

export class SeatController {
  // *
  // * GET BY ORGANIZATION
  // *
  async getByOrganization(req: Request, res: Response) {
    // Get organization ID from parameters
    const { orgId } = req.params;
  
    try {
      const response = await prisma.organization.findMany({
        where: { id: orgId },
        include: { seats: true },
      });
  
      res.status(200).json({ data: response });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve organization seats" });
    }
  };

  // *
  // * GET BY ID
  // *
  async getById(req: Request, res: Response) {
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
          .json({ error: "Seat not found for this organization." });
        return;
      }
  
      res.status(200).json({ data: response });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve seat" });
    }
  };

  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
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
        res.status(404).json({ error: "Seat not found for this organization" });
        return;
      }

      if(userId.length == 0) {
        const seat = await prisma.seat.findUnique({
          where: {id: seatId},
          include: {user : true}
        })
        if(!seat) return
        const id = seat.user?.learnifierId
        const list = await participationList(id);
        console.log(list)
        if(list === undefined) res.status(500).json({message: 'Internal servar error'})
        if(!list) return
        list.map((v) => {
          removeUserFromProject(v.id, v.projectId)
        })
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
      res.status(500).json({ message: "Failed to update seat" });
    }
  };  
}

export const seatController = new SeatController();
