import mongoose from "mongoose";
const Schema = mongoose.Schema;

const userSchema = new Schema({
    firstName:{
        type: String,
        require: true
    },
    lastName:{
        type: String,
        require: true
    },
    email:{
        type: String,
        require: true,
        unique: true 
    },
    password:{
        type: String,
        require: true
    },
    role:{
        type: String,
        enum: ["admin","user"],
        default:"user"
    }
},{timestamps:true});

const User = mongoose.model('user',userSchema);

export default User;