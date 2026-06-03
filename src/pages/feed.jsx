import { useEffect, useState } from "react";
import api from "../services/api";

import "../styles/feed.css";

import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import SidebarDrawer from "../components/SidebarDrawer";

function Feed() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await api.get("/posts");
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="feed-container">
      <div className="feed-header">
        <div className="header-left">
          <SidebarDrawer />
          <div className="header-text">
            <h1 className="feed-title">Social Feed</h1>
            <p className="feed-subtitle">
              Welcome, {localStorage.getItem("username")}
            </p>
          </div>
        </div>
      </div>

      <CreatePost fetchPosts={fetchPosts} />

      <div className="posts-container">
        {posts.length > 0 ? (
          posts.map((post) => (
            <PostCard key={post._id} post={post} fetchPosts={fetchPosts} />
          ))
        ) : (
          <div className="no-posts">No posts available</div>
        )}
      </div>
    </div>
  );
}

export default Feed;