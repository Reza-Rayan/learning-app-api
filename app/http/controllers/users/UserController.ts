import {Controller} from "app/http/controllers/Controller";
import {NextFunction, Response} from "express";
import User from "app/http/models/User";
import {AuthRequest} from "app/@types/express";
// ------------------------------------------------------------------------------------------->

export default class UserController extends Controller {
    public async index(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const users = await User.find();
            if (users.length == 0) {
                return res.status(404).json({message: 'No user found.'});
            }
            return res.status(200).json({users: users});
        } catch (err) {
            next(err);
        }
    }

    public async show(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const {id} = req.params;
            const user = await User.findById(id);
            if (!user) {
                return res.status(404).json({message: 'No user found.'});
            }
            return res.status(200).json({user});

        } catch (err) {
            next(err);
        }
    }
}