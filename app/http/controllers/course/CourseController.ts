import {Request, Response, NextFunction} from "express";
import {Controller} from "app/http/controllers/Controller";
import Course from "app/http/models/Course";

// ------------------------------------------------------------------------>

export default class CourseController extends Controller {
    // Show All Course
    public async index(req: Request, res: Response, next: NextFunction) {
        try {
            const {category, instructor, isPublished} = req.query;
            const filter: any = {};
            if (category) filter.category = category;
            if (instructor) filter.instructor = instructor;
            if (isPublished !== undefined) filter.isPublished = isPublished === "true";

            const courses = await Course.find(filter)
                .populate("instructor", "name email role")
                .populate("students", "name email")
                .populate("lessons", "title description duration")

            res.status(200).json({courses});

        } catch (error) {
            next(error);
        }

    }

    // Show Selected Course
    async show(req: Request, res: Response, next: NextFunction) {
        try {
            const {id} = req.params;
            const course = await Course.findById(id)
                .populate("instructor", "name email role")
                .populate("students", "name email")
                .populate("lessons", "title description duration isPublished");

            if (!course) {
                return res.status(404).json({message: "Course not found"});
            }
            // Check Published or not
            if (!course.isPublished) {
                return res.status(403).json({message: "Course not published yet"});
            }
            res.status(200).json({course});

        } catch (error) {
            next(error);
        }
    }
}