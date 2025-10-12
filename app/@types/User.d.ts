import {Document} from "mongoose";

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'student' | 'admin';

    comparePassword(password: string): Promise<boolean>;
}