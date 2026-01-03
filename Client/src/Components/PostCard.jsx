export default function PostCard({ post, onViewComments }) {
  return (
    <div className="card h-100 shadow-sm">

      {/* Image */}
      <img
        src={post.imageUrl}
        alt="post"
        className="card-img-top"
        style={{
          height: "220px",
          objectFit: "cover"
        }}
      />

      {/* Body */}
      <div className="card-body d-flex flex-column">
        <h6 className="fw-bold mb-1">
          {post.user?.name || "Unknown User"}
        </h6>

        <p
          className="text-muted mb-3"
          style={{
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical"
          }}
        >
          {post.caption}
        </p>

        {/* Button always at bottom */}
        <button
          className="btn btn-sm btn-outline-dark mt-auto my-2"
          onClick={() => onViewComments(post)}
        >
          View Comments
        </button>
               
      </div>
    </div>
  );
}