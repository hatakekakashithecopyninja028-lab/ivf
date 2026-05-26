import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import enquiryRoutes from "./routes/enquiryRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import authRoutes from "./routes/authRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// serve uploaded blog images
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.use("/api/enquiry", enquiryRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/admin", authRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(8000, () => {
  console.log("Server running on port 8000");
});
