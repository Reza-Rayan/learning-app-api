import {Router} from "express";
import CreateLessonController from "app/http/controllers/lesson/CreateLessonController";
import {authMiddleware} from "app/http/middlewares/authMiddleware";
import LessonController from "app/http/controllers/lesson/LessonController";
import {DeleteLessonController} from "app/http/controllers/lesson/DeleteLessonController";
import UpdateLessonController from "app/http/controllers/lesson/UpdateLessonController";
// --------------------------------------------------------------------------------------------->

const LessonRouter = Router();
// Controllers
const createLessonController = new CreateLessonController();
const showLessonController = new LessonController();
const deleteLessonController = new DeleteLessonController();
const updateLessonController = new UpdateLessonController();

LessonRouter.post("/:courseId",
    authMiddleware,
    createLessonController.validate(),
    createLessonController.create.bind(createLessonController)
);
LessonRouter.get("/:courseId",
    showLessonController.index.bind(showLessonController),
);
LessonRouter.get("/show/:lessonId",
    showLessonController.show.bind(showLessonController)
);
LessonRouter.delete("/:courseId/:lessonId",
    authMiddleware,
    deleteLessonController.delete.bind(deleteLessonController)
);
LessonRouter.patch("/:courseId/:lessonId",
    authMiddleware,
    updateLessonController.update.bind(updateLessonController)
);


export default LessonRouter;
