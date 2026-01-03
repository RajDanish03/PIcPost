import { useState, useEffect } from "react";
import { addComment, getComments } from "../services/api";

export default function CommentModal({ post, onClose }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Fetch comments on modal open
  useEffect(() => {
    const fetchAllComments = async () => {
      try {
        setFetching(true);
        const res = await getComments(post._id);
        setComments(res.data);
      } catch (error) {
        console.error("Error fetching comments:", error);
        setComments([]);
      } finally {
        setFetching(false);
      }
    };
    fetchAllComments();
  }, [post._id]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    setLoading(true);
    try {
      const res = await addComment(post._id, newComment);
      setComments([...comments, res.data]); // update local state
      setNewComment(""); // clear input
    } catch (error) {
      console.error("Error adding comment:", error);
      alert("Failed to add comment");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "10%",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "white",
        borderRadius: "8px",
        width: "90%",
        maxWidth: "500px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        zIndex: 100,
        padding: "1rem",
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="btn-close"
        style={{ float: "right" }}
      ></button>

      <h5>Comments</h5>

      {/* Comments list */}
      <div
        style={{
          maxHeight: "200px",
          overflowY: "auto",
          marginBottom: "1rem",
          border: "1px solid #ddd",
          padding: "0.5rem",
          borderRadius: "4px",
        }}
      >
        {fetching ? (
          <p>Loading comments...</p>
        ) : comments.length === 0 ? (
          <p>No comments yet.</p>
        ) : (
          comments.map((c) => <p key={c._id || c.id}>{c.text}</p>)
        )}
      </div>

      {/* Add new comment */}
      <div className="input-group">
        <input
          type="text"
          placeholder="Add a comment..."
          className="form-control"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          disabled={loading}
        />
        <button
          className="btn btn-primary"
          onClick={handleAddComment}
          disabled={loading}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
}
