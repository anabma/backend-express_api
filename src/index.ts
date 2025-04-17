import { PrismaClient } from "@prisma/client";
import express from "express";
import { swaggerDocument } from "./swagger/swagger";
import swaggerUi from "swagger-ui-express";

import organizationRouter from "./routes/organization.routes";
import subscriptionRouter from "./routes/subscription.routes";
import orgprofileRouter from "./routes/orgprofile.routes";
import userRoutes from "./routes/user.routes";
import courseRoutes from "./routes/course.routes";
import orgcourseRoutes from "./routes/orgcourse.routes";
<<<<<<< src/index.ts
import teamRoutes from "./routes/team.routes";
import { swaggerDocument } from "./swagger/swagger";
import swaggerUi from "swagger-ui-express";
=======
import gameformatRoutes from "./routes/gameformat.routes";
import cors from 'cors';
>>>>>>> src/index.ts

const app = express();
export const prisma = new PrismaClient({
  log: ["error", "warn"],
});
app.use(express.json());

const corsOptions = {
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'], 
  credentials: true
};

console.log('CORS Options:', corsOptions);

app.use(cors(corsOptions));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/organizations", organizationRouter);
app.use("/subscriptions", subscriptionRouter);
app.use("/orgprofiles", orgprofileRouter);
app.use("/users", userRoutes);
app.use("/courses", courseRoutes);
app.use("/orgcourses", orgcourseRoutes);
app.use("/teams", teamRoutes);
app.use("/gameformats", gameformatRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
