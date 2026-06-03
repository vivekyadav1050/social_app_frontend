// PostCard.jsx
import { useState } from "react";
import api from "../services/api";
import "../styles/postcard.css";

function PostCard({ post, fetchPosts }) {
  const [comment, setComment] = useState("");
  const [isLiking, setIsLiking] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);
  const [error, setError] = useState("");

  const likePost = async () => {
    if (isLiking) return;
    setIsLiking(true);
    setError("");
    try {
      await api.put(`/posts/${post._id}/like`, {
        username: localStorage.getItem("username"),
      });
      await fetchPosts();
    } catch (err) {
      console.error(err);
      setError("Failed to like. Please try again.");
    } finally {
      setIsLiking(false);
    }
  };

  const addComment = async () => {
    if (!comment.trim()) {
      setError("Comment cannot be empty.");
      return;
    }
    if (isCommenting) return;
    setIsCommenting(true);
    setError("");
    try {
      await api.post(`/posts/${post._id}/comment`, {
        username: localStorage.getItem("username"),
        text: comment.trim(),
      });
      setComment("");
      await fetchPosts();
    } catch (err) {
      console.error(err);
      setError("Failed to post comment. Please try again.");
    } finally {
      setIsCommenting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addComment();
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-avatar">
          {post.username?.charAt(0)?.toUpperCase() || "U"}
        </div>
        <h4 className="post-username">{post.username}</h4>
      </div>

      {post.text && <p className="post-text">{post.text}</p>}

      {post.image && (
        <div className="post-image-wrapper">
          <img className="post-image" src={post.image} alt="Post visual" />
        </div>
      )}

      <div className="post-stats">
        <span className="stat">❤️ {post.likes?.length || 0}</span>
        <span className="stat">💬 {post.comments?.length || 0}</span>
      </div>

      <div className="post-actions">
        <button
          className={`like-btn ${isLiking ? "loading" : ""}`}
          onClick={likePost}
          disabled={isLiking}
        >
          {isLiking ? <span className="spinner-small"></span> : "❤️ Like"}
        </button>
      </div>

      {error && <div className="post-error">{error}</div>}

      <div className="comment-section">
        <div className="comment-input-wrapper">
          <input
            className="comment-input"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isCommenting}
          />
          <button
            className={`comment-submit ${isCommenting ? "loading" : ""}`}
            onClick={addComment}
            disabled={isCommenting}
          >
            {isCommenting ? <span className="spinner-small"></span> : "Post"}
          </button>
        </div>

        <div className="comments-list">
          {post.comments?.map((item, index) => (
            <div className="comment" key={index}>
              <div className="comment-meta">
                <span className="comment-username">{item.username}</span>
              </div>
              <p className="comment-text">{item.text}</p>
            </div>
          ))}
          {post.comments?.length === 0 && (
            <p className="no-comments">No comments yet. Be the first!</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PostCard;