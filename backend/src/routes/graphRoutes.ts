import { Router } from "express";
import { createGraphController, getGraphsController, getGraphByIdController,
    deleteGraphController } from "../controllers/graphController.js";

import { authenticateToken } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/", authenticateToken, createGraphController);
router.get("/", authenticateToken, getGraphsController);
router.get("/:id", authenticateToken, getGraphByIdController);
router.delete("/:id", authenticateToken, deleteGraphController);

export default router;