import e from "express";
import { addUser, delUser, getAllUser, login } from "../controllers/userController.js";
import authorize from "../middlewares/authorize.js";
const router = e.Router();

router.post('/', addUser)

router.post('/login',login)

// router.delete('/:id',authorize(["admin"]), delUser)
router.delete('/:id', delUser)

router.get('/allusers', getAllUser)

export default router