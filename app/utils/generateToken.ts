import jwt from 'jsonwebtoken';
import {IUser} from 'app/http/models/User';

export function generateToken(user: IUser): string {
    const payload = {
        id: user._id,
        email: user.email,
        role: user.role,
    };

    return jwt.sign(
        payload,
        String(process.env.JWT_SECRET),
        {expiresIn: '1d'} // token valid for 1 day
    );
}
