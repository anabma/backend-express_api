/*
  Warnings:

  - A unique constraint covering the columns `[learnifierId]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "OrgProfile" ALTER COLUMN "logo" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "learnifierId" TEXT,
ADD COLUMN     "profileImage" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "User_learnifierId_key" ON "User"("learnifierId");
