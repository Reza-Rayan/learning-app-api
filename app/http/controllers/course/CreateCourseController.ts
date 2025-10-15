import {Request, Response, NextFunction} from "express";
import {Controller} from "app/http/controllers/Controller";
import {body, validationResult} from "express-validator";
import Course from "app/http/models/Course";
import User from "app/http/models/User";
import {AuthRequest} from "app/@types/express";
// ------------------------------------------------------------------------------>

export default class CreateCourseController extends Controller {
    /**
     * Validation rules for creating a course
     */
    public validateCreate() {
        return [
            body("title")
                .notEmpty().withMessage("Course title is required")
                .isLength({min: 3}).withMessage("Title must be at least 3 characters long"),
            body("description")
                .notEmpty().withMessage("Description is required")
                .isLength({min: 10}).withMessage("Description must be at least 10 characters long"),
            body("price")
                .notEmpty().withMessage("Price is required")
                .isFloat({gt: 0}).withMessage("Price must be greater than 0"),
            body("category")
                .notEmpty().withMessage("Category is required"),
        ];
    }


    public async create(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({errors: errors.array()});
                return;
            }

            const {title, description, price, category} = req.body;

            // 👈 now TS knows user exists on req
            const userId = req.user?.id;

            const user = await User.findById(userId);
            if (!user || user.role !== "admin") {
                res.status(403).json({message: "Access denied. Only admins can create courses."});
                return;
            }
            const thumbnailPath = req.file ? `/uploads/courses/banners/${req.file.filename}` : undefined;

            const course = new Course({
                title,
                description,
                price,
                category,
                instructor: user._id,
                thumbnail: thumbnailPath,
            });

            await course.save();

            res.status(201).json({message: "Course created successfully", course});
        } catch (error) {
            next(error);
        }
    }
}
