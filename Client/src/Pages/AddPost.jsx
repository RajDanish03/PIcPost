import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../services/api"; // API function to create post

export default function AddPost() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageUrl || !caption) {
      alert("Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      await createPost({ imageUrl, caption });
      alert("Post created successfully!");
      navigate("/");  // Redirect to home/feed after adding
    } catch (error) {
      alert("Error creating post");
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="container my-4" style={{ maxWidth: "600px" }}>
      <h2>Add Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input
            type="text"
            className="form-control"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Enter image URL"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Caption</label>
          <textarea
            className="form-control"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Enter caption"
            rows={3}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Posting..." : "Add Post"}
        </button>
      </form>
    </div>
  );
}
