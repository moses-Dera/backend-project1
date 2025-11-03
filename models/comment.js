import mongoose, { mongo } from "mongoose";
const schema = mongoose.Schema;

const commentSchema = new schema ({
    text:{
        type:String,
        require:true
    }
},{timestamps:true});

const Comment = mongoose.model('comment', commentSchema)

export default Comment;
