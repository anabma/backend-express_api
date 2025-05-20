import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { enrichUserWithCourses } from "../utils/userHelpers";

type UserRole = "USER" | "ADMIN" | "SUPERADMIN";

const getUserByRole = (role: UserRole) => async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({
      where: { role },
      include: { 
        organization: {
          include: {
            subscription: true,
            profile: true,
          },
        },
        teams: { include: { courses: true } },
        assignedCourses: true,
      }
    });

    if (!user) {
      res.status(404).json({ error: `No ${role.toLowerCase()} found` });
      return;
    }

    res.status(200).json({ 
      data: enrichUserWithCourses(user)
    });
  } catch (error) {
    console.error(`Error fetching ${role}:`, error);
    res.status(500).json({ error: "Failed to retrieve test user" });
  }
};

export class TestController {
  getUser = getUserByRole("USER");
  getAdmin = getUserByRole("ADMIN");
  getSuperAdmin = getUserByRole("SUPERADMIN");
  
  getByRole = async (req: Request, res: Response) => {
  const { role } = req.params as { role: UserRole };
  
  if (!["USER", "ADMIN", "SUPERADMIN"].includes(role)) {
    res.status(400).json({ error: "Invalid role" });
    return;
  }
  
  return getUserByRole(role)(req, res);
};
}

export const testController = new TestController();

// export const getUser = async (req: Request, res: Response) => {
//   try {
//     const user = await prisma.user.findFirst({where: {role: "USER"},
//       select: {
//         id: true,
//         firstName: true,
//         lastName: true,
//         email: true,
//         role: true,
//         profileImage: true,
//         organization: {
//           include: {
//             subscription: true,
//             profile: true,
//           },
//         },
//         seat: true,
//         assignedCourses: true,
//         teams: true,
//         ownedOrganization: true,
//         organizationId: true
//       },});
//     res.status(200).json({ data: addFullNameToUser(user) });
//   } catch (error) {
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// export const getAdmin = async (req: Request, res: Response) => {
//   try {
//     const user = await prisma.user.findFirst({where: {role: "ADMIN"},
//       select: {
//         id: true,
//         firstName: true,
//         lastName: true,
//         email: true,
//         role: true,
//         profileImage: true,
//         organization: {
//           include: {
//             subscription: true,
//             profile: true,
//           },
//         },
//         seat: true,
//         assignedCourses: true,
//         teams: true,
//         ownedOrganization: true,
//         organizationId: true
//       },});

//     res.status(200).json({ data: addFullNameToUser(user) });
//   } catch (error) {
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// export const getSuperAdmin = async (req: Request, res: Response) => {
//   try {
//     const user = await prisma.user.findFirst({where: {role: "SUPERADMIN"},
//       select: {
//         id: true,
//         firstName: true,
//         lastName: true,
//         email: true,
//         role: true,
//         profileImage: true,
//         organization: {
//           include: {
//             subscription: true,
//             profile: true,
//           },
//         },
//         seat: true,
//         assignedCourses: true,
//         teams: true,
//         ownedOrganization: true,
//       },});
//     res.status(200).json({ data: addFullNameToUser(user) });
//   } catch (error) {
//     res.status(500).json({ error: "Internal server error" });
//   }
// };
