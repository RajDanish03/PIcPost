import { useState } from "react";
import PostContext from "./PostContext";
import { getPosts } from "../services/api";

const PostState = ({ children }) => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await getPosts();
    setPosts(res.data);
  };

  return (
    <PostContext.Provider value={{ posts, fetchPosts }}>
      {children}
    </PostContext.Provider>
  );
};

export default PostState;
