import {Request, Response, NextFunction} from "express";
import {Controller} from "app/http/controllers/Controller";
import Lesson from "app/http/models/Lesson";
import Course from "app/http/models/Course";
// -------------------------------------------------------------------->


export default class LessonController extends Controller {
    public async index(req: Request, res: Response, next: NextFunction) {
        try {
            const {courseId} = req.params;
            const course = await Course.findById(courseId)
                .populate("instructor", "name email role")
                .populate("students", "name email role");
            if (!course) {
                return res.status(404).json({error: "Course not found"});
            }

            const lessons = await Lesson.find({course: courseId}).sort({createdAt: 1})
                .populate("course", "title description instructor isPublished students level");

            return res.status(200).json({
                lessons
            });

        } catch (error) {
            next(error);
        }
    }

    public async show(req: Request, res: Response, next: NextFunction) {
        try {
            const {lessonId} = req.params;


            const lesson = await Lesson.findById(lessonId)
                .populate("course", "title description instructor isPublished students level");
            return res.status(200).json({
                lesson
            })
        } catch (error) {
            next(error);
        }
    }
}