import {Router} from "express";
import CreateLessonController from "app/http/controllers/lesson/CreateLessonController";
import {authMiddleware} from "app/http/middlewares/authMiddleware";
import LessonController from "app/http/controllers/lesson/LessonController";

const LessonRouter = Router();
// Controllers
const createLessonController = new CreateLessonController();
const showLessonController = new LessonController();

LessonRouter.post("/:courseId",
    authMiddleware,
    createLessonController.validate(),
    createLessonController.create.bind(createLessonController)
)
LessonRouter.get("/:courseId",
    showLessonController.index.bind(showLessonController),
)
LessonRouter.get("/show/:lessonId",
    showLessonController.show.bind(showLessonController))


export default LessonRouter;
