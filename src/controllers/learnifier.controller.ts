import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { SerializeUser } from "../types/models";
import { participationResponse } from "../types/responses";

const username = process.env.LEARNIFIER_PUBLIC_KEY;
const password = process.env.LEARNIFIER_SECRET_KEY;
let auth = btoa(`${username}:${password}`);
const endpointURL = process.env.LEARNIFIER;

interface projectResponse {
  name: string;
  uuid: string;
  userDescription: string;
  id: string;
}

export class LearnifyController {
  // GET /learnifier/projects

  async projectList(req: Request, res: Response) {
    try {
      const request = await fetch(`${endpointURL}/orgunits/7757/projects/`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Basic ${auth}`,
        },
      });

      const response = await request.json();
      if (!response) res.status(500);
      res.status(200).json({
        data: response.map((project: projectResponse) => {
          return {
            description: project.userDescription,
            name: project.name,
            id: project.uuid,
            learnifiedId: project.id,
          };
        }),
      });
    } catch (error) {
      console.error("Error:", error);
    }
  }

  // POST /learnifier/user

  async createUser(req: Request, res: Response) {
    const user: SerializeUser = req.body;
    try {
      const request = await fetch(`${endpointURL}/users`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Basic ${auth}`,
        },
        body: JSON.stringify({
          externalId: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          primaryEmail: user.email,
        }),
      });
      const response = await request.json();
      if (!response) res.status(500);
      res.status(201).json({ data: response });
    } catch (error) {
      console.error("Error:", error);
    }
  }

  // POST /learnifier/user/participation

  async getUserParticipations(req: Request, res: Response) {
    const user = req.user as SerializeUser;
    try {
      const request = await fetch(
        `${endpointURL}/users/${user.id}/projectParticipations`,
        {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            Authorization: `Basic ${auth}`,
          },
        }
      );
      const response = await request.json();
      if (!response) res.status(500);
      res.status(200).json({
        data: response.map((v: participationResponse) => {
          return {
            projectName: v.projectName,
            accessLink: v.accessLink,
            id: v.id,
          };
        }),
      });
    } catch (error) {
      console.error("Error:", error);
    }
  }

  // GET /learnifier/user

  async getUser(req: Request, res: Response) {
    const user = req.user as SerializeUser;
    try {
      const request = await fetch(`${endpointURL}/extuser?extid=${user.id}`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Basic ${auth}`,
        },
      });
      const response = await request.json();
      res.status(201).json({ data: response });
    } catch (error) {
      console.error("Error:", error);
    }
  }
  // GET /learnifier/user/:externalId
  async getUserByExtId(req: Request, res: Response) {
    const { externalId } = req.params;
    try {
      const request = await fetch(
        `${endpointURL}/extuser?extid=${externalId}`,
        {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            Authorization: `Basic ${auth}`,
          },
        }
      );
      const response = await request.json();
      res.status(201).json({ data: response });
    } catch (error) {
      res.status(404).json({ error: error });
      console.error("Error:", error);
    }
  }

    // GET /learnifier/learnUser/:externalId
    async getUserByLearnifierId(req: Request, res: Response) {
        const { learnifierId } = req.params;
        try {
          const request = await fetch(
            `${endpointURL}/users/${learnifierId}`,
            {
              method: "GET",
              headers: {
                "Content-type": "application/json",
                Authorization: `Basic ${auth}`,
              },
            }
          );
          const response = await request.json();
          res.status(201).json({ data: response });
        } catch (error) {
          res.status(404).json({ error: error });
          console.error("Error:", error);
        }
      }

  // PATCH /learnifier/user

  async updateUser(req: Request, res: Response) {
    const user = req.user as SerializeUser;
    try {
      const request = await fetch(`${endpointURL}/`, {
        method: "PATCH",
        headers: {
          "Content-type": "application/json",
          Authorization: `Basic ${auth}`,
        },
        body: JSON.stringify({
          ...req.body,
        }),
      });
    } catch (error) {
      console.error("Errro:", error);
    }
  }

  // GET /learnifier/participation

  async getParticipaiton(req: Request, res: Response) {
    const user = req.user as SerializeUser;

    try {
      const request = await fetch(
        `${endpointURL}/orgunits/7757/projects/44431/participants`,
        {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            Authorization: `Basic ${auth}`,
          },
        }
      );
      const response = await request.json();
      if (!response) res.status(500);
      res.status(200).json({ data: response });
    } catch (error) {
      console.error("Errro:", error);
    }
  }
  // POST /learnifier/participation

  async createParticipaiton(req: Request, res: Response) {
    const user = req.user as SerializeUser;
    try {
      const request = await fetch(
        `${endpointURL}/orgunits/7757/projects/44431/createParticipant`,
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
            Authorization: `Basic ${auth}`,
          },
          body: JSON.stringify({
            extid: "1234",
            email: "money@bigmoney.com",
            activate: true,
          }),
        }
      );
      const response = await request.json();
      if (!response) res.status(500);
      res.status(200).json({ data: response });
    } catch (error) {
      console.error("Errro:", error);
    }
  }
  // GET /learnifier/awards

  async getAwards(req: Request, res: Response) {
    try {
      const request = await fetch(`${endpointURL}/awards`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Basic ${auth}`,
        },
      });
      const response = await request.json();
      if (!response) res.status(500);
      res.status(200).json({ data: response });
    } catch (error) {
      console.error("Errro:", error);
    }
  }

  // GET /learnifier/user/awards/:externalId

  async getAwardsByExtId(req: Request, res: Response) {
    const { externalId } = req.params;
    try {
      const request = await fetch(`${endpointURL}/userawards?userId=${externalId}`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `Basic ${auth}`,
        },
      });
      const response = await request.json();
      if (!response) res.status(500);
      res.status(200).json({ data: response });
    } catch (error) {
      console.error("Errro:", error);
    }
  }
}

export const learnifyController = new LearnifyController();
