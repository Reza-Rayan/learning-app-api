import {Document} from "mongoose";

export interface ILesson extends Document {
    title: string;
    content: string;
    duration?: number;
    course: mongoose.Types.ObjectId;
    order?: number;
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
}