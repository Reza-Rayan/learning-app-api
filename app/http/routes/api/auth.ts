import {Router} from "express";
import RegisterController from "app/http/controllers/auth/RegisterController";
import LoginController from "app/http/controllers/auth/LoginController";


const AuthRouter = Router();
const registerController = new RegisterController();
const loginController = new LoginController();

AuthRouter.post(
    '/signup',
    registerController.validate(),
    registerController.register.bind(registerController)
)
AuthRouter.post(
    '/login',
    loginController.validate(),
    loginController.login.bind(loginController)
);

export default AuthRouter;