import {Request, Response, NextFunction} from "express";
import {Controller} from "app/http/controllers/Controller";
import Course from "app/http/models/Course";
import User from "app/http/models/User";
import {AuthRequest} from "app/@types/express";
// ------------------------------------------------------------------------>

export default class DeleteCourseController extends Controller {
    public async delete(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const {id} = req.params;
            const userId = req.user?.id;

            const course = await Course.findById(id);
            if (!course) {
                return res.status(404).json({message: "Course not found"});
            }

            // Only admin or instructor can delete
            const user = await User.findById(userId);
            if (!user) {
                return res.status(403).json({message: "Unauthorized"});
            }

            if (user.role !== "admin" && course.instructor.toString() !== userId) {
                return res.status(403).json({message: "Access denied. Only admin or course instructor can delete."});
            }

            await course.deleteOne();

            res.status(200).json({message: "Course deleted successfully"});

        } catch (error) {
            next(error);
        }
    }
}