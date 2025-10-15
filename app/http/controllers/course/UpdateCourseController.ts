import {NextFunction, Response} from "express";
import {Controller} from "app/http/controllers/Controller";
import {body, validationResult} from "express-validator";
import User from "app/http/models/User";
import Course from "app/http/models/Course";
import {AuthRequest} from "app/@types/express";

// ------------------------------------------------------------------------>

export default class UpdateCourseController extends Controller {
    public validateUpdate() {
        return [
            body("title").optional().isLength({min: 3}).withMessage("Title must be at least 3 characters"),
            body("description").optional().isLength({min: 10}).withMessage("Description must be at least 10 characters"),
            body("price").optional().isFloat({gt: 0}).withMessage("Price must be greater than 0"),
            body("category").optional().notEmpty().withMessage("Category cannot be empty"),
            body("level").optional().notEmpty().withMessage("Level cannot be empty"),
            body("isPublished").optional().isBoolean().withMessage("isPublished must be true or false"),
        ];
    }

    public async update(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const {id} = req.params;
            const userId = req.user?.id;

            // Validate request body
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({errors: errors.array()});
            }

            const course = await Course.findById(id);
            if (!course) {
                return res.status(404).json({message: "Course not found"});
            }

            // Only admin or instructor can update
            const user = await User.findById(userId);
            if (!user) {
                return res.status(403).json({message: "Unauthorized"});
            }

            if (user.role !== "student" && course.instructor.toString() !== userId) {
                return res.status(403).json({message: "Access denied. Only admin or course instructor can update."});
            }

            if (req.file) {
                course.thumbnail = `/uploads/courses/banners/${req.file.filename}`;
            }

            // Update fields if provided
            const {title, description, price, category, level, isPublished} = req.body;
            if (title !== undefined) course.title = title;
            if (description !== undefined) course.description = description;
            if (price !== undefined) course.price = price;
            if (category !== undefined) course.category = category;
            if (level !== undefined) course.level = level;
            if (isPublished !== undefined) course.isPublished = isPublished;

            await course.save();

            res.status(200).json({message: "Course updated successfully", course});
        } catch (error) {
            next(error);
        }
    }
}