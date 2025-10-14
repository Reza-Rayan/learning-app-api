import {NextFunction, Response} from "express";
import {Controller} from "app/http/controllers/Controller";
import User from "app/http/models/User";
import {AuthRequest} from "app/@types/express";
// ----------------------------------------------------------------------------------------->

export default class PromoteUserController extends Controller {
    public async promote(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const {id} = req.params;
            const {role} = req.body;

            if (!["student", "admin"].includes(role)) {
                return res.status(400).json({error: "Invalid role provided"});
            }

            const user = await User.findById(id);
            if (!user) {
                return res.status(404).json({error: "User not found"});
            }

            user.role = role;
            await user.save();

            return res.status(200).json({
                message: `User promoted to ${role} successfully`,
                user,
            });
        } catch (error) {
            next(error);
        }
    }
}
