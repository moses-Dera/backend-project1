import Comment from "../models/comment.js";

const addComment = async (req,res)=>{
    try{
        let { text} = req.body;
        
        if(!text) {
            return res.status(400).json({message:"All fields are required"})
        }

        let comment = await Comment.create({
            text, 
             author: req.user.id
        })
        res.status(201).json({message:"comment  successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal server error"})
        
    }
}


export {
    addComment
}