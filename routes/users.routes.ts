//const Router = require("express");
import { Router} from "express";
import { validateId, validateUserBody, validatePatch } from "../validators/users.validators";
const router: Router = Router();

router.get("/", (req, res) => {
  res.send("Fetching all users from database...");
});


router.get("/:id", validateId, (req, res) => {
  res.send("Fetching user with ID: " + req.params.id);
});

router.post("/", validateUserBody, (req, res) => {
  res.status(201).json({ message: "User created successfully", data: req.body });
});


router.put("/:id", validateId, validateUserBody, (req, res) => {
  res.send('User ' + req.params.id + "fully updated");
});

router.patch("/:id", validateId, validatePatch, (req, res) => {
  const patchId = req.params.id;
  res.send("Element will be updated with " + patchId);
});


router.delete("/:id", validateId, (req, res) => {
  const deletedId = req.params.id;
  res.send("Element will be deleted with " + deletedId);
});

export default router;
