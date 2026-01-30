import { type Request, type Response, type NextFunction } from 'express';
import validator from "validator";

export const validateCardBody = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).json({ error: "Operation failed: No data provided." });
    return;
  }

  const { cardNumber, cardHolder, cvv, cardType } = req.body;
  const cardTypes: string[] = ["visa", "mastercard", "amex"];

  if (!cardNumber || !validator.isCreditCard(cardNumber)) {
    res.status(400).json({ error: "Invalid credit card number" });
    return;
  }

  if (!cardHolder || !validator.isAlpha(cardHolder, "en-US", { ignore: " " })) {
    res.status(400).json({ error: "Card holder name must be alphabetic" });
    return;
  }

  if (!cvv || !validator.isNumeric(cvv) || !validator.isLength(cvv, { min: 3, max: 4 })) {
    res.status(400).json({ error: "Invalid CVV (must be 3 or 4 digits)" });
    return;
  }

  if (!cardType || !cardTypes.includes(cardType.toLowerCase())) {
    res.status(400).json({
      error: "Invalid card type. Must be: visa, mastercard, or amex",
    });
    return;
  }

  next();
};

export const validateCardPatch = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).json({ error: "Update failed: No data provided." });
    return;
  }

  const { cardHolder } = req.body;

  if (cardHolder !== undefined && !validator.isAlpha(cardHolder, "en-US", { ignore: " " })) {
    res.status(400).json({ error: "Card holder must be alphabetic" });
    return;
  }

  next();
};