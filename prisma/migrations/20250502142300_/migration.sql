/*
  Warnings:

  - You are about to drop the column `gameFormatId` on the `Course` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `Seat` will be added. If there are existing duplicate values, this will fail.
  - Made the column `userId` on table `Seat` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `gameFormatId` to the `Team` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Course" DROP CONSTRAINT "Course_gameFormatId_fkey";

-- DropForeignKey
ALTER TABLE "Seat" DROP CONSTRAINT "Seat_userId_fkey";

-- AlterTable
ALTER TABLE "Course" DROP COLUMN "gameFormatId";

-- AlterTable
ALTER TABLE "Seat" ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Team" ADD COLUMN     "gameFormatId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "password";

-- CreateTable
CREATE TABLE "_CourseToGameFormat" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CourseToGameFormat_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CourseToGameFormat_B_index" ON "_CourseToGameFormat"("B");

-- CreateIndex
CREATE UNIQUE INDEX "Seat_userId_key" ON "Seat"("userId");

-- AddForeignKey
ALTER TABLE "Seat" ADD CONSTRAINT "Seat_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_gameFormatId_fkey" FOREIGN KEY ("gameFormatId") REFERENCES "GameFormat"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CourseToGameFormat" ADD CONSTRAINT "_CourseToGameFormat_A_fkey" FOREIGN KEY ("A") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CourseToGameFormat" ADD CONSTRAINT "_CourseToGameFormat_B_fkey" FOREIGN KEY ("B") REFERENCES "GameFormat"("id") ON DELETE CASCADE ON UPDATE CASCADE;
