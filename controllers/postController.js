import Post from "../models/post.js";

const addPost = async (req,res)=>{
    try{
        let {heading, snippet, content} = req.body;
        
        if(!heading || !snippet || !content) {
            return res.status(400).json({message:"All fields are required"})
        }
        let post = await Post.create({
            heading,
            snippet,
            content,
            author: req.user.id
        })
        res.status(201).json({message:"posted  successfully",
           posts : post
          })
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal server error"})
        
    }
}
const delPost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Post ID is required" });
    }

    const post = await Post.findByIdAndDelete(id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const  getAllPost = async (req,res)=>{
  try {

     const posts = await Post.find()

    if(!posts || posts.length == 0) {
      return res.status(404).json({messaage:"no post found"})
    }
    res.status(200).json({
      message:"all post delivered successfully",
      posts: posts
    })
  }catch(error){ 
    console.log(error)
    res.status(500).json({message:"internal server errror"})
  }

}

const getSinglePost = async (req, res) => {
  try {
    const { id } = req.params; // get post id from the URL
    const post = await Post.findById(id); // find by ID

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({
      message: "Post fetched successfully",
      post: post
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export {
    addPost,
    delPost,
    getAllPost,
    getSinglePost
}