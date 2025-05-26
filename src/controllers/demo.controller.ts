//Endpoints purely meant to be used for generating data for demos
import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { generateUsersForOrg, IOrganization } from "../utils/demoUtils";
import { SerializeUser } from "../types/models";
import { generateWelcomeMessage } from "../utils/welcomeMessages";

class DemoController {
  async createOrganization(req: Request, res: Response) {
    const { association, seats } = req.body;
    const { id } = req.user as SerializeUser;

    try {
      if (!association) {
        res.status(400).json({ error: "Invalid arguments used" });
        return;
      }

      const welcomeMessage = generateWelcomeMessage(association);

      const org = await prisma.organization.create({
        data: {
          name: association,
          owner: { connect: { id: id } },
          profile: {
            create: {
              logo: "",
              colors: "",
              introText: welcomeMessage,
            },
          },
          subscription: {
            create: {
              paymentInfo: "",
              seatLimit: seats,
            },
          },
        },
        include: {
          owner: true,
          profile: true,
          subscription: { select: { seatLimit: true } },
        },
      });

      await prisma.user.update({
        where: { id: id },
        data: {
          organizationId: org.id,
          role:"ADMIN"
        },
      });

      await generateUsersForOrg(org as IOrganization);
      res.status(201).json({ data: org });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
          res
            .status(409)
            .json({ error: "Organization with that name already exists" });
        } else {
          res.status(500).json({ error: "Failed to create organization" });
          console.error(error)
        }
      }
    }
  }
}


export const demoController = new DemoController()