import {Router} from "express";
import CreateCourseController from "app/http/controllers/course/CreateCourseController";
import {authMiddleware} from "app/http/middlewares/authMiddleware";
import CourseController from "app/http/controllers/course/CourseController";
import DeleteCourseController from "app/http/controllers/course/DeleteCourseController";
import UpdateCourseController from "app/http/controllers/course/UpdateCourseController";
import {uploadMiddleware} from "app/http/middlewares/uploadMiddleware";
// ------------------------------------------------------------------------------------------------------->


const CourseRouter = Router();
// Controllers
const courseController = new CourseController();
const createCourseController = new CreateCourseController();
const deleteController = new DeleteCourseController();
const updateController = new UpdateCourseController();

const uploadBanner = uploadMiddleware(
    "courses/banners",
    /jpeg|jpg|png|webp|gif/,
    2 * 1024 * 1024 // 2MB
);

// Routes
CourseRouter.post(
    "/create",
    authMiddleware,
    uploadBanner.single("thumbnail"),
    createCourseController.validateCreate(),
    createCourseController.create.bind(createCourseController)
);
CourseRouter.get("/", courseController.index);
CourseRouter.get("/:id", courseController.show);

CourseRouter.delete("/:id", authMiddleware, deleteController.delete);

CourseRouter.put(
    "/:id",
    authMiddleware,
    uploadBanner.single("thumbnail"),
    updateController.validateUpdate(),
    updateController.update.bind(updateController)
);


export default CourseRouter;