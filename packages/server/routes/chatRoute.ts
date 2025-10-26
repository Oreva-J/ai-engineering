import { Router, type Request, type Response } from "express";
import { chatController } from "../controllers/chat.controller";
import { summerizerControllers } from "../controllers/summerizer.controller";

const {getProductReviews, summerizeReviews} = summerizerControllers

const router = Router();
router.post("/api/chat", chatController.sendMessage);

router.get("/api/product/:id/review", getProductReviews)
router.post("/api/product/:id/summerise", summerizeReviews)

export default router;