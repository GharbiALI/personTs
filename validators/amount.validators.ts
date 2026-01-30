import { type Request, type Response, type NextFunction } from 'express';
import validator from "validator";

export const validateAmountBody = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).json({ error: "Operation failed: No data provided." });
    return; 
  }

  const { amount, currency, type } = req.body;

  if (!amount || !validator.isFloat(amount.toString(), { min: 0.01 })) {
    res.status(400).json({ error: "Amount must be a positive number greater than 0" });
    return;
  } 

  if (!currency || !validator.isISO4217(currency)) {
    res.status(400).json({
      error: "Invalid currency format (Use 3-letter codes like TND or USD)",
    });
    return;
  }

  if (!type || !["income", "expense"].includes(type)) {
    res.status(400).json({ error: "Type must be either 'income' or 'expense'" });
    return;
  }

  next();
};

export const validateAmountPatch = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).json({ error: "Update failed: No data provided." });
    return;
  }

  const { amount, currency } = req.body;

  if (amount !== undefined && !validator.isFloat(amount.toString(), { min: 0.01 })) {
    res.status(400).json({ error: "New amount must be a positive number" });
    return;
  } 
  
  if (currency !== undefined && !validator.isISO4217(currency)) {
    res.status(400).json({ error: "New currency format is invalid" });
    return;
  }

  next();
};