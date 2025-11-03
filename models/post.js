import mongoose, { mongo } from "mongoose";
const schema = mongoose.Schema;

const postSchema = new schema ({
    heading:{
        type: String,
        require:true
    },
    snippet:{
        type:String,
        required:true
    },
    content:{
        type:String,
        require:true
    },

},{timestamps:true});



const Post = mongoose.model('post', postSchema)

export default Post;
