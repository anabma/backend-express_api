import { User } from "@prisma/client";

export const addFullNameToUser = (user: any) => {
  if (!user || typeof user !== 'object') {
    return user;
  }

  const enhancedUser = { ...user };
  
  if ('firstName' in user && 'lastName' in user) {
    enhancedUser.fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim();
  }
  
  return enhancedUser;
};