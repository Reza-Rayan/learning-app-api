import {model, Schema} from 'mongoose';
import {ICourse} from "app/@types/Course";
// --------------------------------------------------------------------------->

const CourseSchema = new Schema<ICourse>(
    {
        title: {type: String, required: true, trim: true, minlength: 3, maxlength: 100},
        description: {type: String, required: true, minlength: 10},
        instructor: {type: Schema.Types.ObjectId, ref: 'User', required: true},
        students: [{type: Schema.Types.ObjectId, ref: 'User'}],
        price: {type: Number, default: 0},
        category: {type: String, required: true},
        level: {
            type: String,
            enum: ['beginner', 'intermediate', 'advanced'],
            default: 'beginner',
        },
        thumbnail: {type: String},
        lessons: [
            {
                title: {type: String, required: true},
                content: {type: String, required: true},
                duration: {type: Number},
            },
        ],
        isPublished: {type: Boolean, default: false},
    },
    {timestamps: true}
);

export default model<ICourse>('Course', CourseSchema);