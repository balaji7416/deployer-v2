import { AppError } from "../../shared/errors/app-error.js";
import type { ErrorRequestHandler } from "express";

export const errorMiddleWare: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  if (res.headersSent) return;

  //application errors
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  //malformed json sent to express.json()
  if (
    typeof error === "object" &&
    error !== null &&
    "type" in error &&
    error.type === "entity.parse.failed"
  ) {
    return res.status(400).json({
      message: "Invalid JSON request body.",
    });
  }

  //unexpected errors
  console.log("Unhandled Error: ", error);

  res.status(500).json({
    message: "Internal server error.",
  });
};
