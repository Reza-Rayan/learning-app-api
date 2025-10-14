import {Document, model, Schema, Types} from "mongoose";
import bcrypt from 'bcrypt';

// --------------------------------------------------------------------------->
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'student' | 'admin';
    courses: Types.ObjectId[];

    comparePassword(password: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
    name: {type: String, required: true, minlength: 3, maxlength: 50},
    email: {type: String, required: true, unique: true, lowercase: true},
    password: {type: String, required: true, minlength: 6},
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student',
    },
    courses: [
        {
            type: Schema.Types.ObjectId,
            ref: "Course",
        },
    ],

}, {timestamps: true});


// Hash password before saving
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});


UserSchema.methods.comparePassword = async function (password: string) {
    return bcrypt.compare(password, this.password);
};

export default model<IUser>('User', UserSchema);


