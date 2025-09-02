import { body } from "express-validator";
import { validationErrorHandler } from "../utils/index.js";

export const taskValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 3 }),
  // body("description").optional().isLength({ min: 5 }),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed"])
    .withMessage("Invalid status"),
  validationErrorHandler,
];
