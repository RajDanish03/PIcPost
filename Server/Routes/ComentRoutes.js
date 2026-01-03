const express = require("express");
const router = express.Router();
const auth = require("../Middleware/auth")
const commentController = require("../Controllers/CommentControl")

// GET comments of a post
router.get("/:postId", commentController.getComments);

// POST add comment to a post (protected)
router.post("/:postId", auth, commentController.addComment);

// DELETE comment (protected, owner only)
router.delete("/:postId/:commentId", auth, commentController.deleteComment);

module.exports = router;