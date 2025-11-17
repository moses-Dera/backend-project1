import e from "express";
import { addUser, delUser, editUser, getAllUser, login , forgotPassword, resetPassword} from "../controllers/userController.js";
import authorize from "../middlewares/authorize.js";
const router = e.Router();

router.post('/', addUser)

router.post('/login',login)

router.delete('/:id',authorize(["admin"]), delUser)

router.get('/allusers', getAllUser)

router.put('/:id', authorize(["admin"]), editUser)

router.post('/forgot-password', forgotPassword)

router.post('/reset-password/:resetToken', resetPassword)

export default router   