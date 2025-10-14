import {Router} from "express";
import CreateUserController from "app/http/controllers/users/CreateUserController";
import {authMiddleware} from "app/http/middlewares/authMiddleware";
import UserController from "app/http/controllers/users/UserController";
import DeleteUserController from "app/http/controllers/users/DeleteUserController";
import UpdateUserController from "app/http/controllers/users/UpdateUserController";
import PromoteUserController from "app/http/controllers/users/PromoteUserController";
// ----------------------------------------------------------------------------------------------->

const UserRouter = Router();
// Controllers
const createUserController = new CreateUserController();
const userController = new UserController();
const deleteUserController = new DeleteUserController();
const updateUserController = new UpdateUserController();
const promoteUserController = new PromoteUserController();


UserRouter.post("/",
    authMiddleware,
    createUserController.validate(),
    createUserController.create.bind(createUserController),
);

UserRouter.get("/",
    authMiddleware,
    userController.index.bind(userController)
);

UserRouter.get("/:id",
    authMiddleware,
    userController.show.bind(userController)
);

UserRouter.delete("/:id",
    authMiddleware,
    deleteUserController.delete.bind(deleteUserController)
);

UserRouter.patch("/:id",
    authMiddleware,
    updateUserController.update.bind(updateUserController)
);

UserRouter.patch("/:id/promote",
    authMiddleware,
    promoteUserController.promote.bind(promoteUserController)
);


export default UserRouter;