-- AlterTable
ALTER TABLE "OrgProfile" ALTER COLUMN "logo" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "profileImage" TEXT;
