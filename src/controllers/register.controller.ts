import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export class RegisterController {
  register = async (req: Request, res: Response) => {
    const { firstName, lastName, email, phone, association, seats } = req.body;

    if (!firstName || !lastName || !email || !phone || !association || !seats) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    try {
      const result = await prisma.$transaction(async (tx) => {
        //Skapa user
        const user = await tx.user.create({
          data: {
            firstName,
            lastName,
            email,
            role: "ADMIN",
          },
        });

        //Skapa organization
        const organization = await tx.organization.create({
          data: {
            name: association,
            ownerId: user.id,
          },
        });

        //Koppla user till organization
        await tx.user.update({
          where: { id: user.id },
          data: {
            organizationId: organization.id,
          },
        });

        //Skapa orgprofile
        await tx.orgProfile.create({
          data: {
            phone: parseInt(phone),
            logo: "",
            colors: "",
            introText: "Välkommen till vår förening",
            organizationId: organization.id,
          },
        });

        //Skapa seats
        const createdSeats = await Promise.all(
          Array.from({ length: parseInt(seats) }).map(() =>
            tx.seat.create({
              data: {
                organizationId: organization.id,
              },
            })
          )
        );

        return { user, organization, seats: createdSeats.length };
      });

      res.status(201).json({
        message: "Registration successful",
        data: result,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Registration failed" });
    }
  };
}

export const registerController = new RegisterController();
