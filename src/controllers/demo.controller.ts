//Endpoints purely meant to be used for generating data for demos
import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { generateUsersForOrg, IOrganization } from "../utils/demoUtils";
import { SerializeUser } from "../types/models";
import { Course, Prisma } from "@prisma/client";
import { loadFromJson } from "../utils/loadFileData";

class DemoController {
  async createOrganization(req: Request, res: Response) {
    const { association, seats } = req.body;
    const { id } = req.user as SerializeUser;

    try {
      if (!association) {
        res.status(400).json({ error: "Invalid arguments used" });
        return;
      }

      const org = await prisma.organization.create({
        data: {
          name: association,
          owner: { connect: { id: id } },
          profile: {
            create: {
              logo: "",
              colors: "",
              introText: "Välkommen till vår förening",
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
          role: "ADMIN",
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
          console.error(error);
        }
      }
    }
  }
  async createCourseData(req: Request, res: Response) {
    const DATA_LOCATION = "prisma/seed_data";

    // Load game formats from JSON
    type GameFormatCreate = Prisma.GameFormatCreateInput;
    const gameFormats = loadFromJson<GameFormatCreate[]>(
      "gameFormats.json",
      DATA_LOCATION
    );

    let responseData: any;

    for (const format of gameFormats) {
      const existingFormat = await prisma.gameFormat.findFirst({
        where: { name: format.name },
      });

      if (!existingFormat) {
        const newFormat = await prisma.gameFormat.create({
          data: {
            name: format.name,
            ages: format.ages,
          },
        });        
          responseData.newFormats.push(newFormat)

      }
    }

    // Load courses from JSON
    type CourseCreate = Prisma.CourseCreateInput;
    const courses = loadFromJson<CourseCreate[]>("courses.json", DATA_LOCATION);

    let savedCourses: Course[] = [];

    for (const course of courses) {
      const existingCourse = await prisma.course.findFirst({
        where: { name: course.name },
      });

      if (!existingCourse) {
        const formatName = (() => {
          if (!course.format) return "";
          if (typeof course.format === "string") return course.format;
          // Handle case where format might be from JSON with different structure
          return (course.format as any).name || "";
        })();

        const existingFormat = await prisma.gameFormat.findFirst({
          where: { name: formatName },
        });

        const newCourse = await prisma.course.create({
          data: {
            name: course.name,
            description: course.description,
            learnifierId: course.learnifierId || "default-id",
            // Instead of directly using "format", use proper connection syntax
            ...(existingFormat ? { gameFormatId: existingFormat.id } : {}),
          },
        });

        savedCourses.push(newCourse);
      }
    }
    res.status(200).json({message:{formats: responseData, courses: savedCourses}})
  }
}

export const demoController = new DemoController();
