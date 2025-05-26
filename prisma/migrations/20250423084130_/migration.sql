/*
  Warnings:

  - You are about to drop the column `format` on the `Course` table. All the data in the column will be lost.
  - You are about to drop the column `orgCourseId` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `InvitationCode` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[code]` on the table `InvitationCode` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_orgCourseId_fkey";

-- AlterTable
ALTER TABLE "Course" DROP COLUMN "format",
ADD COLUMN     "gameFormatId" TEXT;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "orgCourseId";

-- DropEnum
DROP TYPE "Format";

-- CreateTable
CREATE TABLE "GameFormat" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ages" INTEGER[],

    CONSTRAINT "GameFormat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Team" (
    "id" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "gender" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_OrgCourseToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_OrgCourseToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_Coaches" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_Coaches_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_OrgCourseToUser_B_index" ON "_OrgCourseToUser"("B");

-- CreateIndex
CREATE INDEX "_Coaches_B_index" ON "_Coaches"("B");

-- CreateIndex
CREATE UNIQUE INDEX "InvitationCode_email_key" ON "InvitationCode"("email");

-- CreateIndex
CREATE UNIQUE INDEX "InvitationCode_code_key" ON "InvitationCode"("code");

-- AddForeignKey
ALTER TABLE "Course" ADD CONSTRAINT "Course_gameFormatId_fkey" FOREIGN KEY ("gameFormatId") REFERENCES "GameFormat"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrgCourseToUser" ADD CONSTRAINT "_OrgCourseToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "OrgCourse"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrgCourseToUser" ADD CONSTRAINT "_OrgCourseToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Coaches" ADD CONSTRAINT "_Coaches_A_fkey" FOREIGN KEY ("A") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Coaches" ADD CONSTRAINT "_Coaches_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
