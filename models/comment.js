import mongoose, { mongo } from "mongoose";
const schema = mongoose.Schema;

const commentSchema = new schema ({
    text:{
        type:String,
        require:true
    },
    author:{
        type : mongoose.Types.ObjectId,
        ref:"user"
    }

},{timestamps:true});

const Comment = mongoose.model('comment', commentSchema)

export default Comment;
