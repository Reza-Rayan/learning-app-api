import {Controller} from "app/http/controllers/Controller";
import {Response, NextFunction} from "express";
import {AuthRequest} from "app/@types/express";
import User from "app/http/models/User";
// ------------------------------------------------------------------>


export default class DeleteUserController extends Controller {
    public async delete(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const {id} = req.params;
            const user = await User.findById(id);
            if (!user) {
                return res.status(404).send({error: 'User not found'});
            }
            await user.deleteOne();
            return res.status(200).send({message: 'User deleted successfully.'});
        } catch (error) {
            next(error);
        }
    }
}