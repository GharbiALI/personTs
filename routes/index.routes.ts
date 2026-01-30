import { Router } from "express";
const router = Router();

import usersRoutes from "./users.routes";
//import amountRoutes from "./amount.routes";
//import cardsRoutes from "./cards.routes";


router.use("/users", usersRoutes);
//router.use("/cards", cardsRoutes);
//router.use("/amount", amountRoutes);


export default router;