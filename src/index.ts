import express from "express";
import passport from "passport";
import cookieSession from "cookie-session";
import cors from "cors";
const setup = require("./utils/passport");
import { swaggerDocument } from "./swagger/swagger";
import swaggerUi from "swagger-ui-express";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";

import organizationRouter from "./routes/organization.routes";
import orgprofileRouter from "./routes/organization.profile.routes";
import orgcourseRoutes from "./routes/organization.course.routes";
import subscriptionRouter from "./routes/subscription.routes";

import courseRoutes from "./routes/course.routes";
import teamRoutes from "./routes/team.routes";
import gameformatRoutes from "./routes/gameformat.routes";
import feedbackRoutes from "./routes/feedback.routes";
import documentsRoutes from "./routes/documents.routes";

import meRoutes from "./routes/me.routes";
import testRoutes from "./routes/test.routes";
import path from "path";
import learnifierRoutes from "./routes/learnifier.routes";
import pagesRoutes from "./routes/page.routes"

const app = express();

app.use(express.json());

// Cookies
app.use(
  cookieSession({
    name: "academy",
    keys: [`${process.env.SESSION_KEY}`, `${process.env.SECRET_SESSION_KEY}`],
    maxAge: 24 * 60 * 60 * 1000,
  })
);

// Session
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

// Passport
app.use(passport.initialize());
app.use(passport.session());

// Swagger Docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"],
  credentials: true,
};

// CORS
console.log("CORS Options:", corsOptions);
app.use(cors(corsOptions));


// Routes
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/organizations", organizationRouter);
app.use("/subscriptions", subscriptionRouter);
app.use("/orgprofiles", orgprofileRouter);
app.use("/users", userRoutes);
app.use("/courses", courseRoutes);
app.use("/auth", authRoutes);
app.use("/test", testRoutes);
app.use("/learnifier", learnifierRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/orgcourses", orgcourseRoutes);
app.use("/teams", teamRoutes);
app.use("/gameformats", gameformatRoutes);
app.use("/me", meRoutes);
app.use("/documents", documentsRoutes);
app.use("/feedback", feedbackRoutes);
app.use("/pages", pagesRoutes)
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
