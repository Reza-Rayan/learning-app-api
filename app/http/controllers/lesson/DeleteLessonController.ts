import {Controller} from "app/http/controllers/Controller";
import {Request, Response, NextFunction} from "express";
import Lesson from "app/http/models/Lesson";
import Course from "app/http/models/Course";

// ----------------------------------------------------------->

export class DeleteLessonController extends Controller {
    public async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const {courseId, lessonId} = req.params;

            // Check if the course exists
            const course = await Course.findById(courseId);
            if (!course) {
                return res.status(404).json({error: "Course not found"});
            }

            // Check if the lesson exists
            const lesson = await Lesson.findById(lessonId);
            if (!lesson) {
                return res.status(404).json({error: "Lesson not found"});
            }

            // Delete lesson from DB
            await Lesson.findByIdAndDelete(lessonId);

            // Remove the lesson from the course's lessons array (optional)
            course.lessons = course.lessons.filter(
                (id: any) => id.toString() !== lessonId
            );
            await course.save();

            return res.status(200).json({
                message: "Lesson deleted successfully",
                data: {
                    deletedLessonId: lessonId,
                    courseId: course._id
                },
            });
        } catch (error) {
            next(error);
        }
    }

}