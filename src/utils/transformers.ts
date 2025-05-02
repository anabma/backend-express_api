import { User } from "@prisma/client";

export const addFullNameToUser = (user: User) => {
  if (!user) return null;
  return {
    ...user,
    fullName: `${user.firstName} ${user.lastName}`
  };
};
