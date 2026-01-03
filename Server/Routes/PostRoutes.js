const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const postController = require("../Controllers/PostControl");

// GET all posts
router.get("/", postController.getPosts);

// POST add new post (protected)
router.post("/", auth, postController.addPost);

// DELETE post (protected, owner only)
router.delete("/:id", auth, postController.deletePost);

module.exports = router;