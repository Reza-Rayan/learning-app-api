import mongoose, {Document, Types} from "mongoose";

export interface ICourse extends Document {
    title: string;
    description: string;
    instructor: Types.ObjectId; // user who created the course
    students: Types.ObjectId[]; // enrolled users
    price: number;
    category: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    thumbnail?: string;
    lessons: mongoose.Types.ObjectId[];
    isPublished: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}