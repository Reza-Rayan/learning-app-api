import mongoose, {Schema} from "mongoose";
import {ILesson} from "app/@types/Lesson";


const lessonSchema = new Schema<ILesson>(
    {
        title: {type: String, required: true},
        content: {type: String, required: true},
        duration: {type: Number, default: 0}, // minutes
        order: {type: Number, default: 0},
        isPublished: {type: Boolean, default: false},
        course: {
            type: Schema.Types.ObjectId,
            ref: "Course",
            required: true,
        },
    },
    {timestamps: true}
);

export default mongoose.model<ILesson>("Lesson", lessonSchema);
