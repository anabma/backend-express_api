/*
  Warnings:

  - You are about to drop the column `uploaderId` on the `Document` table. All the data in the column will be lost.
  - You are about to drop the `_OrgCourseToUser` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_uploaderId_fkey";

-- DropForeignKey
ALTER TABLE "_OrgCourseToUser" DROP CONSTRAINT "_OrgCourseToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_OrgCourseToUser" DROP CONSTRAINT "_OrgCourseToUser_B_fkey";

-- AlterTable
ALTER TABLE "Document" DROP COLUMN "uploaderId",
ADD COLUMN     "imgURL" TEXT;

-- DropTable
DROP TABLE "_OrgCourseToUser";

-- CreateTable
CREATE TABLE "_CourseToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CourseToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CourseToUser_B_index" ON "_CourseToUser"("B");

-- AddForeignKey
ALTER TABLE "_CourseToUser" ADD CONSTRAINT "_CourseToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CourseToUser" ADD CONSTRAINT "_CourseToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
