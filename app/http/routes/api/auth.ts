import {Router} from "express";
import RegisterController from "app/http/controllers/auth/RegisterController";


const AuthRouter = Router();
const registerController = new RegisterController();

AuthRouter.post(
    '/signup',
    registerController.validate(),
    registerController.register.bind(registerController)
)


export default AuthRouter;