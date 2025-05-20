import { User, Course, Team } from "@prisma/client";
import { addFullNameToUser } from "./transformers";

interface UserWithCourses extends User {
  teams: Array<Team & { courses?: Course[] }>;
  assignedCourses: Course[];
}

export const enrichUserWithCourses = (user: UserWithCourses) => {
  // Extract courses from teams
  const teamCourses = user.teams.flatMap(team => team.courses || []);
  
  // Combine with directly assigned courses
  const allCourses = [...user.assignedCourses, ...teamCourses];
  
  // Create a unique set of courses based on course ID
  const uniqueCourses = Array.from(
    new Map(allCourses.map(course => [course.id, course])).values()
  );
  
  // Return the enhanced user object
  return {
    ...addFullNameToUser(user),
    teamCourses,
    courses: uniqueCourses,
  };
};

export const enrichUsersWithCourses = (users: UserWithCourses[]) => {
  return users.map(user => enrichUserWithCourses(user));
};
