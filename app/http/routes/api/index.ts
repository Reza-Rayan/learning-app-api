import {Router} from "express";
// Routes
import AuthRouter from "app/http/routes/api/auth";
import CourseRouter from "app/http/routes/api/course";
// --------------------------------------------------------------->

const APIRouter = Router();

APIRouter.use('/auth', AuthRouter);
APIRouter.use('/courses', CourseRouter);

export default APIRouter;