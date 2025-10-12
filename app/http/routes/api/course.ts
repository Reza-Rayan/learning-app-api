import {Router} from "express";
import CreateCourseController from "app/http/controllers/course/CreateCourseController";
import {authMiddleware} from "app/http/middlewares/authMiddleware";
import CourseController from "app/http/controllers/course/CourseController";


const CourseRouter = Router();
// Controllers
const createCourseController = new CreateCourseController();
const courseController = new CourseController();


// Routes
CourseRouter.post(
    "/create",
    authMiddleware,
    createCourseController.validateCreate(),
    createCourseController.create.bind(createCourseController)
);
CourseRouter.get("/", courseController.index);
CourseRouter.get("/:id", courseController.show);


export default CourseRouter;