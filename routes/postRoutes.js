import e from "express";
import { addPost, delPost, getAllPost, getSinglePost } from "../controllers/postController.js";
import authorize from "../middlewares/authorize.js";

const router = e.Router();

router.post("/",authorize ,addPost);

router.delete("/:id",authorize, delPost);

router.get("/", getAllPost);

router.get("/:id", getSinglePost);

export default router;
