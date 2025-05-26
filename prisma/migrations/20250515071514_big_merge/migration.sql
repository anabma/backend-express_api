/*
  Warnings:

  - You are about to drop the column `uploaderId` on the `Document` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_uploaderId_fkey";

-- AlterTable
ALTER TABLE "Document" DROP COLUMN "uploaderId",
ADD COLUMN     "imgURL" TEXT;
