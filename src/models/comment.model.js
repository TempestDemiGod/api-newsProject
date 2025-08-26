import { Schema , model } from "mongoose";
import { formatDate } from "../utils/formateData.util.js";

const commentSchema = new Schema({
    content: { type: String, required: [true, 'Must specify comment content'], trim: true },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    countLikes: { type: Number, default: 0, min: 0 },
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    countDislikes: { type: Number, default: 0, min: 0 },
    dislikes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, {
    timestamps: true
})

commentSchema.virtual('data').get(function(){
    return formatDate(this.createdAt);
})

export default model('Comment', commentSchema)