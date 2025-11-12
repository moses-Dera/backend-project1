import e from "express";
import { addComment } from "../controllers/commentController.js";
import authorize from "../middlewares/authorize.js";
const router = e.Router();

router.post('/',authorize(["admin", "user"]),addComment)

export default router