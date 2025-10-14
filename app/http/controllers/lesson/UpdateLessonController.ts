import {Controller} from "app/http/controllers/Controller";
import {NextFunction, Request, Response} from "express";
import Course from "app/http/models/Course";
import Lesson from "app/http/models/Lesson";
// --------------------------------------------------------------------------------------------->

export default class UpdateLessonController extends Controller {
    public async update(req: Request, res: Response, next: NextFunction) {
        try {
            const {courseId, lessonId} = req.params;
            const updateData = req.body;

            // Check if course exists
            const course = await Course.findById(courseId);
            if (!course) {
                return res.status(404).json({error: "Course not found"});
            }

            // Check if lesson exists
            const lesson = await Lesson.findById(lessonId);
            if (!lesson) {
                return res.status(404).json({error: "Lesson not found"});
            }

            // Update lesson fields
            const updatedLesson = await Lesson.findByIdAndUpdate(
                lessonId,
                {$set: updateData},
                {new: true, runValidators: true}
            ).populate({
                path: "course",
                select: "title description instructor isPublished students level",
                populate: {
                    path: "instructor",
                    select: "name email role"
                }
            });

            return res.status(200).json({
                message: "Lesson updated successfully",
                data: {
                    lesson: updatedLesson
                }
            });
        } catch (error) {
            next(error);
        }
    }

}