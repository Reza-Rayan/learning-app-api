import {Controller} from "app/http/controllers/Controller";
import {NextFunction, Request, Response} from "express";
import User from "app/http/models/User";
// --------------------------------------------------------------------------------------------->

export default class UpdateUserController extends Controller {
    public async update(req: Request, res: Response, next: NextFunction) {
        try {
            const {id} = req.params;
            const updateData = req.body;

            const user = await User.findById(id)
            if (!user) {
                return res.status(404).send({message: 'User not found'});
            }

            const updatedUser = await User.findByIdAndUpdate(
                id,
                {$set: updateData},
                {new: true, runValidators: true}
            )

            return res.status(200).json({
                message: "User updated successfully",
                data: {
                    user: updatedUser
                }
            });

        } catch (error) {
            next(error);
        }
    }

}