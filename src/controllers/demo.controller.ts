
//Endpoints purely meant to be used for generating data for demos
import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { SerializeUser } from "../types/models";
import {generateUserData} from "../../prisma/seed";


const generateUsersForOrg = (organizationId: string) => {
  const users = Array.from({ length: 10 }, (_, i) => {return generateUserData()}
}

export class DemoController {

    async createOrganization(req: Request, res: Response) {
            const { name } = req.body;
            const { id } = req.user as SerializeUser;
        
            try {
              if (!name) {
                res.status(400).json({ error: "Invalid arguments used" });
                return;
              }
        
              const org = await prisma.organization.create({
                data: {
                  name,
                  owner: { connect: { id: id } },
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

              generateUsersForOrg(org.id)
              res.status(201).json({ data: org });
            } catch (error) {
              if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === "P2002") {
                  res
                    .status(409)
                    .json({ error: "Organization with that name already exists" });
                } else {
                  res.status(500).json({ error: "Failed to create organization" });
                }
              }
            }

    }
}