import {Request, Response, NextFunction} from 'express';
import {Controller} from "app/http/controllers/Controller";
import {body, validationResult} from "express-validator";
import User from "app/http/models/User";
import bcrypt from "bcrypt";
import {generateToken} from "app/utils/generateToken";
// ------------------------------------------------------------------------------>

export default class LoginController extends Controller {
    public validate() {
        return [
            body('email')
                .notEmpty().withMessage('Email is required')
                .isEmail().withMessage('Please provide a valid email'),
            body('password')
                .notEmpty().withMessage('Password is required'),
        ];
    }

    public async login(req: Request, res: Response, next: NextFunction) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({errors: errors.array()});
                return;
            }

            const {email, password} = req.body;
            const user = await User.findOne({email});

            if (!user) {
                res.status(400).json({message: 'Invalid email or password'});
                return;
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                res.status(400).json({message: 'Invalid email or password'});
                return;
            }

            const token = generateToken(user);

            res.status(200).json({
                message: 'Login successful',
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
                token,
            });
        } catch (error) {
            next(error);
        }
    }
}
