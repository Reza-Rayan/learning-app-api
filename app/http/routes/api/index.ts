import {Router} from "express";
// Routes
import AuthRouter from "app/http/routes/api/auth";
import CourseRouter from "app/http/routes/api/course";
import LessonRouter from "app/http/routes/api/lesson";
// --------------------------------------------------------------->

const APIRouter = Router();

APIRouter.use('/auth', AuthRouter);
APIRouter.use('/courses', CourseRouter);
APIRouter.use('/lessons', LessonRouter);

export default APIRouter;