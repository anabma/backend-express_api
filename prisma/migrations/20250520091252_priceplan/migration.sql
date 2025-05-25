-- CreateEnum
CREATE TYPE "PlanType" AS ENUM ('MONTHLY', 'YEARLY');

-- AlterTable
ALTER TABLE "OrgCourse" ADD COLUMN     "allAccess" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "OrgProfile" ADD COLUMN     "email" TEXT,
ADD COLUMN     "phone" INTEGER;

-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN     "pricePlan" "PlanType" NOT NULL DEFAULT 'YEARLY';
