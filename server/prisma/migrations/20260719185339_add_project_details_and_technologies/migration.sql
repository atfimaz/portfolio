-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "details" TEXT,
ADD COLUMN     "technologies" TEXT[] DEFAULT ARRAY[]::TEXT[];
