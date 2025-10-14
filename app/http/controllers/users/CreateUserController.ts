import {Controller} from "app/http/controllers/Controller";
import {Response, NextFunction} from "express";
import User from "app/http/models/User";
import {AuthRequest} from "app/@types/express";
import {body, validationResult} from "express-validator";
// --------------------------------------------------------------------->


export default class CreateUserController extends Controller {
    public validate() {
        return [
            body('name')
                .notEmpty().withMessage('Name is required')
                .isLength({min: 3}).withMessage('Name must be at least 3 characters'),
            body('email')
                .isEmail().withMessage('Invalid email address'),
            body('password')
                .isLength({min: 6}).withMessage('Password must be at least 6 characters'),
        ];
    }

    public async create(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({errors: errors.array()});
            }
            const {name, email, password} = req.body;
            const existingUser = await User.findOne({email});
            if (existingUser) {
                return res.status(400).json({message: 'Email already registered'});
            }

            const user = new User({name, email, password});
            await user.save();

            res.status(201).json({
                message: 'User created successfully',
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                },
            });

        } catch (error) {
            next(error);
        }
    }
}