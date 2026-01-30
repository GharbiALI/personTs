import { Request,  Response,  NextFunction } from 'express';

import validator from "validator";

export const validateId = (req: Request, res: Response, next: NextFunction): void => {
  const id = req.params.id as string;
  if (!validator.isNumeric(id)) {
     res.status(400).json({ resean: "Your ID is not valid" });
     return;
  } else {
    next();
  }
};

export const validateUserBody = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.body || Object.keys(req.body).length === 0) {
     res
      .status(400)
      .json({ resean: "Operation failed: No data provided." });
      return;
  }
  const { username, email, password } = req.body;
  if (!username || !validator.isAlpha(username, "en-US", { ignore: " " })) {
     res
      .status(400)
      .json({ resean: "Username must contain only alphabetic characters" });
  } else if (!validator.isLength(username, { min: 3 })) {
     res
      .status(400)
      .json({ resean: "Username must be at least 3 characters long" });
  } else if (!email || !validator.isEmail(email)) {
     res
      .status(400)
      .json({ resean: "Please provide a valid email address" });
  } else if (!password || !validator.isStrongPassword(password)) {
     res.status(400).json({
      resean: "Password too weak. Must include uppercase, numbers, and symbols.",
    });
  } else {
    next();
  }
};

export const validatePatch = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.body || Object.keys(req.body).length === 0) {
     res.status(400).json({ error: "Update failed: No data provided." });
     return;
  }

  const { username, email, password } = req.body;

  if (
    username !== undefined &&
    !validator.isAlpha(username, "en-US", { ignore: " " })
  ) {
     res
      .status(400)
      .json({ resean: "New username must be alphabetic only." });
  } else if (
    username !== undefined &&
    !validator.isLength(username, { min: 3 })
  ) {
     res
      .status(400)
      .json({ resean: "New username must be at least 3 chars." });
  } else if (email !== undefined && !validator.isEmail(email)) {
     res.status(400).json({ resean: "New email format is invalid." });
  } else if (password !== undefined && !validator.isStrongPassword(password)) {
     res.status(400).json({ resean: "New password is too weak." });
  } else {
    next();
  }
};
