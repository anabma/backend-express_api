-- CreateTable
CREATE TABLE "_CourseToTeam" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CourseToTeam_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CourseToTeam_B_index" ON "_CourseToTeam"("B");

-- AddForeignKey
ALTER TABLE "_CourseToTeam" ADD CONSTRAINT "_CourseToTeam_A_fkey" FOREIGN KEY ("A") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CourseToTeam" ADD CONSTRAINT "_CourseToTeam_B_fkey" FOREIGN KEY ("B") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;
