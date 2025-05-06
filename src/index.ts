import { PrismaClient } from "@prisma/client";
import express from "express";
import passport from "passport";
import cookieSession from "cookie-session";
import { swaggerDocument } from "./swagger/swagger";
import swaggerUi from "swagger-ui-express";

import organizationRouter from "./routes/organization.routes";
import subscriptionRouter from "./routes/subscription.routes";
import orgprofileRouter from "./routes/orgprofile.routes";
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
import courseRoutes from "./routes/course.routes";

const setup = require("./utils/passport");
import orgcourseRoutes from "./routes/orgcourse.routes";
import teamRoutes from "./routes/team.routes";
import gameformatRoutes from "./routes/gameformat.routes";
import cors from "cors";
import meRoutes from "./routes/me.routes";
import testRoutes from "./routes/test.routes";
import feedbackRoutes from "./routes/feedback.routes";
import documentsRoutes from "./routes/documents.routes";
import path from "path";
//import learnifierRoutes from './routes/learnifier.routes'

const app = express();
export const prisma = new PrismaClient({
  log: ["error", "warn"],
});
app.use(express.json());

app.use(
  cookieSession({
    name: "academy",
    keys: [`${process.env.SESSION_KEY}`, `${process.env.SECRET_SESSION_KEY}`],
    maxAge: 24 * 60 * 60 * 1000,
  })
);
app.use(function (request, response, next) {
  if (request.session && !request.session.regenerate) {
    request.session.regenerate = (cb: Function) => {
      cb();
    };
  }
  if (request.session && !request.session.save) {
    request.session.save = (cb: Function) => {
      cb();
    };
  }
  next();
});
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
app.use("/test", testRoutes);
//app.use('/learnifier', learnifierRoutes)

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/orgcourses", orgcourseRoutes);
app.use("/teams", teamRoutes);
app.use("/gameformats", gameformatRoutes);
app.use("/me", meRoutes);
app.use("/documents", documentsRoutes);
app.use("/feedback", feedbackRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
