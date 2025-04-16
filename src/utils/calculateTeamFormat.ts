import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getGameFormatByBirthYear = async (year: number) => {
  const currentYear = new Date().getFullYear();
  const playerAge = currentYear - year;

  const gameFormats = await prisma.gameFormat.findMany();

  const gameFormat = gameFormats.find(format => format.ages.includes(playerAge));
  // console.log(gameFormat);
  return gameFormat;
}