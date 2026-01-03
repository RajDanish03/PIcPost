const Comment = require("../Model/Comment");
const Post = require("../Model/Post");

// GET all comments of a post
exports.getComments = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId).populate({
      path: "comments",
      populate: { path: "user", select: "name " }
    });

    if (!post) return res.status(404).json({ msg: "Post not found" });
    res.json(post.comments);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// POST add comment to a post
exports.addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    const comment = new Comment({
      user: req.user.id,       // from auth middleware (manual token)
      text: req.body.text
    });

    await comment.save();

    post.comments.push(comment._id);
    await post.save();

    const populatedComment = await comment.populate("user", "name ");
    res.json(populatedComment);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) return res.status(404).json({ msg: "Comment not found" });

    // Check owner
    if (comment.user.toString() !== req.user.id)
      return res.status(401).json({ msg: "User not authorized" });

    // Delete the comment
    await Comment.deleteOne({ _id: req.params.commentId });

    // Remove reference from the post's comments array
    await Post.findByIdAndUpdate(
      req.params.postId,
      { $pull: { comments: req.params.commentId } }
    );

    res.json({ msg: "Comment removed" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
