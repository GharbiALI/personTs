import { Router,type Request, type Response } from "express";
import {
  validateCardBody,
  validateCardPatch,
} from "../validators/cards.validators";
import { validateId } from "../validators/users.validators";

const router: Router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send("Fetching all cards from database...");
});

router.get("/:id", validateId, (req: Request, res: Response) => {
    const getId = req.params.id;
    res.send("Fetching card with " + getId);
});

router.post("/", validateCardBody, (req: Request, res: Response) => {

  res.status(201).send("Card will be posted");
});

router.patch("/:id", validateId, validateCardPatch, (req: Request, res: Response) => {
    const patchId = req.params.id;
    res.send("Element will be updated with " + patchId);
});

router.delete("/:id", validateId, (req: Request, res: Response) => {
    const deletedId = req.params.id;
    res.send("Element will be deleted with " + deletedId);
});

export default router;