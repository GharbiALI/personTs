import { Router,type Request,type Response } from "express";
import {
  validateAmountBody,
  validateAmountPatch,
} from "../validators/amount.validators";
import { validateId } from "../validators/users.validators";

const router: Router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send("Fetching all amounts from database...");
});

router.get("/:id", validateId, (req: Request, res: Response) => {
    const getID = req.params.id;
    res.send("Fetching amount from database with id " + getID);
});

router.post("/", validateAmountBody, (req: Request, res: Response) => {
    res.status(201).send("Amount recorded successfully");
});

router.patch(
  "/:id",
  validateId,
  validateAmountPatch,
  (req: Request, res: Response) => {
    res.json({
      message: "Transaction request updated",
      updates: req.body,
    });
  }
);

router.delete("/reset/:id", validateId, (req: Request, res: Response) => {
  res.json({
    message: `Balance for user ${req.params.id} will be deleted.`,
  });
});

export default router;