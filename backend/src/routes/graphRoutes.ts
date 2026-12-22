import { Router } from "express";

import { createGraphController, getGraphsController, getGraphByIdController,
    deleteGraphController } from "../controllers/graphController.js";

const router = Router();

router.post("/", createGraphController);
router.get("/", getGraphsController);
router.get("/:id", getGraphByIdController);
router.delete("/:id", deleteGraphController);

export default router;