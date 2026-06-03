// CreatePost.jsx
import { useState } from "react";
import api from "../services/api";
import "../styles/createpost.css";


function CreatePost({ fetchPosts }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePost = async () => {
    if (!text.trim() && !image) {
      setError("Please add some text or an image before posting.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("text", text.trim());
      if (image) {
        formData.append("image", image);
      }

      await api.post("/posts", formData);

      // Reset form
      setText("");
      setImage(null);
      // Refresh feed
      await fetchPosts();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to create post. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }
    setImage(file);
    setError("");
  };

  return (
    <div className="create-post-card">
      <div className="create-post-header">
        <div className="user-avatar">
          {localStorage.getItem("username")?.charAt(0)?.toUpperCase() || "U"}
        </div>
        <h3>Create Post</h3>
      </div>

      <textarea
        className="post-textarea"
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (error) setError("");
        }}
        disabled={isLoading}
      />

      <div className="image-upload-area">
        <label htmlFor="post-image" className={`image-upload-label ${isLoading ? "disabled" : ""}`}>
          📷 {image ? "Change Image" : "Add Image"}
        </label>
        <input
          id="post-image"
          className="file-input"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          disabled={isLoading}
        />
      </div>

      {image && (
        <div className="image-preview">
          <div className="preview-container">
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="preview-img"
            />
            <button
              className="remove-image"
              onClick={() => setImage(null)}
              type="button"
              disabled={isLoading}
            >
              ✕
            </button>
          </div>
          <p className="selected-file">{image.name}</p>
        </div>
      )}

      {error && <div className="create-post-error">{error}</div>}

      <button
        className={`post-btn ${isLoading ? "loading" : ""}`}
        onClick={handlePost}
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="spinner"></span>
            Posting...
          </>
        ) : (
          "Post"
        )}
      </button>
    </div>
  );
}

export default CreatePost;