import {Router} from "express";
import CreateCourseController from "app/http/controllers/course/CreateCourseController";
import {authMiddleware} from "app/http/middlewares/authMiddleware";
import CourseController from "app/http/controllers/course/CourseController";
import DeleteCourseController from "app/http/controllers/course/DeleteCourseController";


const CourseRouter = Router();
// Controllers
const courseController = new CourseController();
const createCourseController = new CreateCourseController();
const deleteController = new DeleteCourseController();


// Routes
CourseRouter.post(
    "/create",
    authMiddleware,
    createCourseController.validateCreate(),
    createCourseController.create.bind(createCourseController)
);
CourseRouter.get("/", courseController.index);
CourseRouter.get("/:id", courseController.show);
CourseRouter.delete("/:id", authMiddleware, deleteController.delete);


export default CourseRouter;