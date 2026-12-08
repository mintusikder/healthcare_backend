import express, { Application, Request, Response } from "express";
import { prisma } from "./app/lib/prisma";
import { indexRouter } from "./app/routes";
import globalErrorHandler from "./middlewares/globalErrorHandler";
export const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());
// Specialty API
app.use("/api/v1", indexRouter);
// Global Error Handler — সব Route-এর পরে
app.use(globalErrorHandler);
// Basic route
// app.get('/', (req: Request, res: Response) => {
//   res.send('Hello, TypeScript + Express!');
// });
app.get("/", async (req: Request, res: Response) => {
  const specialty = await prisma.specialty.create({
    data: {
      name: "General Medicine",
      description: "General medicine specialty",
      slug: "general-medicine",
    },
  });
  res.status(200).json({
    success: true,
    message: "Specialty created successfully",
    data: specialty,
  });
});
