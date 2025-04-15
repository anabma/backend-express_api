import { PrismaClient } from "@prisma/client";
import express from "express";

const app = express();
const prisma = new PrismaClient();

app.get("/", (req, res) => {
  res.send("API is up and running!");
});

app.use(express.json());


app.post("/organization", async (req, res) => {
  const { name } = req.body;

  const org = await prisma.organization.create({
    data: {
      name
    }
  })
  res.status(200).json(org);
  console.log(org.name);
})

app.post("/user", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  const newUser = await prisma.user.create({
    data: {
      firstName,
      lastName,
      email,
      password,
      role: {
        connect: {
          name: "User",
          id: "12345"
        }
      }
    }
  })
  res.status(201).json(newUser);
  console.log(newUser);
})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
