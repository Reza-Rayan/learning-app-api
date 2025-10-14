import {AuthRequest} from "app/@types/express";
import {Response, NextFunction} from "express";
import {Controller} from "app/http/controllers/Controller";
import {body, validationResult} from "express-validator";
import Course from "app/http/models/Course";
import Lesson from "app/http/models/Lesson";
import User from "app/http/models/User";

export default class CreateLessonController extends Controller {
    /**
     * Validation for creating a lesson
     */
    public validate() {
        return [
            body("title").notEmpty().withMessage("Lesson title is required"),
            body("content").notEmpty().withMessage("Lesson content is required"),
            body("duration")
                .optional()
                .isNumeric()
                .withMessage("Duration must be a number (in minutes)"),
        ];
    }

    /**
     * Create a lesson for a specific course
     */
    public async create(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const {courseId} = req.params;
            const {title, content, duration} = req.body;

            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({errors: errors.array()});
            }

            const userId = req.user?.id;
            const user = await User.findById(userId);
            if (!user) return res.status(403).json({message: "Unauthorized"});

            const course = await Course.findById(courseId);
            if (!course) return res.status(404).json({message: "Course not found"});

            if (user.role !== "admin" && course.instructor.toString() !== userId) {
                return res
                    .status(403)
                    .json({message: "Only admin or instructor can add lessons."});
            }

            const lesson = new Lesson({
                title,
                content,
                duration,
                course: courseId,
            });

            await lesson.save();

            // Add lesson reference to the course
            // @ts-ignore
            course.lessons.push(lesson._id);
            await course.save();

            res.status(201).json({
                message: "Lesson created successfully",
                data: {
                    lesson,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}
