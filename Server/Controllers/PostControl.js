const Post = require("../Model/Post");
const Comment = require("../Model/Comment");

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "name")
      .populate({
        path: "comments",
        populate: { path: "user", select: "name " }
      })
      .sort({ createdAt: -1 });

    res.json(posts); // <- was missing
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};


// POST add new post (protected)
exports.addPost = async (req, res) => {
  try {
    const { imageUrl, caption } = req.body;
    

    const post = new Post({
     user:req.user.id,
     caption,
     imageUrl,
    });

    await post.save();
    const populatedPost = await post.populate("user","name");
    res.json(populatedPost);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    if (post.user.toString() !== req.user.id)
      return res.status(401).json({ msg: "User not authorized" });

    // Remove all associated comments
    await Comment.deleteMany({ _id: { $in: post.comments } });

    // Delete the post
    await Post.findByIdAndDelete(post._id);
    
    res.json({ msg: "Post removed" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
