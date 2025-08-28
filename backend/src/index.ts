import express from "express";
import cookieParser from "cookie-parser";
import type { Request, Response } from "express";
// import LoginRouter from "@/router/auth.route"; // Uncomment after creating the file

const app = express();

app.use(cookieParser());
app.use(express.json());

// app.use("/auth", LoginRouter); // Uncomment after importing

app.get("/", (req: Request, res: Response) => {
  console.log("/ route called");
  res.send("Welcome to the API");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Error handling for Bun
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  process.exit(1);
});
