import { useContext, useEffect, useState } from "react";
import PostContext from "../Context/PostContext";
import PostCard from "../Components/PostCard";
import CommentModal from "../Components/CommetModal";

export default function Home() {
  const { posts, fetchPosts } = useContext(PostContext);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const openComments = (post) => {
    setSelectedPost(post);
  };

  const closeComments = () => {
    setSelectedPost(null);
  };

  return (
    <>
      {/* Posts Grid */}
      <div className="row g-4 m-0">
        {posts.length === 0 ? (
          <h5 className="text-center mt-4">
            No posts yet
          </h5>
        ) : (
          posts.map((post) => (
            <div
              key={post._id}
              className="col-lg-4 col-md-6 col-sm-12 mb-4"
            >
              <PostCard
                post={post}
                onViewComments={openComments}
              />
            </div>
          ))
        )}
      </div>

      {/* Comment Modal */}
      {selectedPost && (
        <CommentModal
          post={selectedPost}
          onClose={closeComments}
        />
      )}
    </>
  );
}