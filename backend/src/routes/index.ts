import { Router } from "express";
import usageRoutes from "./usage";
import userRoutes from "./users";

const router = Router();

router.use(usageRoutes);
router.use(userRoutes);

export default router;
