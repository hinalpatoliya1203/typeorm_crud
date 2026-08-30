import "reflect-metadata";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Appdata } from "./config/data-source";
import userRoutes from "./routes/userRoutes";

dotenv.config();
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json());
app.use("/users", userRoutes);
Appdata.initialize()
  .then(() => {
    console.log("database connected successfully");

    app.listen(process.env.PORT, () => {
      console.log(`server running on http://localhost:${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("Database connected failed", error);
  });
