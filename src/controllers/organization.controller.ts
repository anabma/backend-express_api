import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { User } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import { updateData } from "../utils/updateHelper";

import { addFullNameToUser } from "../utils/transformers";

import { SeatResponse } from "../types/responses";

// Functions:
// CREATE
// GET ALL
// GET BY ID
// UPDATE
// DELETE

export class OrganizationController {
  // *
  // * CREATE
  // *
  async create(req: Request, res: Response) {
    const { name } = req.body;
    const ownerId = "b78b28b1-1c70-4cea-86d2-732b8106b33a"; // Temp
    //TODO: GET OWNERID FROM JWT?

    try {
      if (!name) {
        res.status(400).json({ message: "Invalid arguments used" });
        return;
      }

      const org = await prisma.organization.create({
        data: {
          name,
          owner: { connect: { id: ownerId } },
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
      res.status(201).json({ data: org });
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
  }

  // *
  // * GET ALL
  // *
  async getAll(req: Request, res: Response) {
    try {
      const organizations = await prisma.organization.findMany({
        include: {
          subscription: true,
          profile: true,
          owner: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
        },
      });

      const transformedOrganizations = organizations.map((org) => ({
        ...org,
        owner: addFullNameToUser(org.owner as User),
      }));

      res.status(200).json({
        data: transformedOrganizations,
        meta: { total: transformedOrganizations.length },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Unknown error" });
    }
  }

  // *
  // * GET BY ID
  // *
  async getById(req: Request, res: Response) {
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
            email: true,
          },
        },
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
            teams: true,
            orgCourse: true,
          },
        };

        if (includeTeams === "true") {
          includeObj.users.include = { teams: true };
        }
      }

      const organization = await prisma.organization.findUnique({
        where: { id },
        include: includeObj,
      });

      if (!organization) {
        res.status(404).json({ message: "Organization not found" });
        return;
      }

      res.status(200).json({ data: organization });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to retrieve organization" });
    }
  }

  // *
  // * UPDATE
  // *
  async update(req: Request, res: Response) {
    const { id } = req.params;
    const { name, ownerId } = req.body;

    //TODO: MIDDLEWARE TO CHECK AUTHENTICATION OF PERSON UPDATING

    try {
      const updatedOrg = await updateData(
        id,
        { name, ownerId },
        "organization"
      );
      res.status(200).json({ data: updatedOrg });
    } catch (error) {
      res.status(500).json({ message: "Failed to update organization" });
    }
  }

  // *
  // * DELETE
  // *
  async delete(req: Request, res: Response) {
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
  }
}

export const organizationController = new OrganizationController();
