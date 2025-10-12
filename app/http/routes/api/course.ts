import {Router} from "express";
import CreateCourseController from "app/http/controllers/course/CreateCourseController";
import {authMiddleware} from "app/http/middlewares/authMiddleware";


const CourseRouter = Router();
// Controllers
const createCourseController = new CreateCourseController();


// Routes
CourseRouter.post(
    "/create",
    authMiddleware,
    createCourseController.validateCreate(),
    createCourseController.create.bind(createCourseController)
);


export default CourseRouter;