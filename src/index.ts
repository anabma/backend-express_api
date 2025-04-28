import { PrismaClient } from "@prisma/client";
import express from "express";
import passport from "passport";

import { swaggerDocument } from "./swagger/swagger";
import swaggerUi from "swagger-ui-express";

import organizationRouter from "./routes/organization.routes";
import subscriptionRouter from "./routes/subscription.routes";
import orgprofileRouter from "./routes/orgprofile.routes";
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
import courseRoutes from "./routes/course.routes";

import session from "express-session";
import orgcourseRoutes from "./routes/orgcourse.routes";
import teamRoutes from "./routes/team.routes";
import gameformatRoutes from "./routes/gameformat.routes";
import cors from "cors";
import meRoutes from "./routes/me.routes";
import testRoutes from "./routes/test.routes";
import documentsRoutes from "./routes/documents.routes"

const app = express();
export const prisma = new PrismaClient({
  log: ["error", "warn"],
});
app.use(express.json());

app.use(
  session({
    secret: `${process.env.SESSION_KEY}`,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000, secure: false },
  })
);
app.use(passport.initialize());
app.use(passport.session());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"],
  credentials: true,
};

console.log("CORS Options:", corsOptions);

app.use(cors(corsOptions));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/organizations", organizationRouter);
app.use("/subscriptions", subscriptionRouter);
app.use("/orgprofiles", orgprofileRouter);
app.use("/users", userRoutes);
app.use("/courses", courseRoutes);
app.use("/auth", authRoutes);
app.use("/test", testRoutes)

app.use("/orgcourses", orgcourseRoutes);
app.use("/teams", teamRoutes);
app.use("/gameformats", gameformatRoutes);
app.use("/me", meRoutes);
app.use("/documents", documentsRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
