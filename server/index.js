
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from "./routes.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);

const PORT = process.env.PORT || 5000;
const MONGODB_URL = process.env.MONGO_URI;

app.use("/api/product", route);

app.get("/", (req, res) => {
  res.json({ message: "Stock Helper API is running!" });
});

mongoose
  .connect(MONGODB_URL)
  .then(() => {
    console.log("Database Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server is connected to port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
  });
