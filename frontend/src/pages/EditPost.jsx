import { useState } from "react";
import axios from "axios";

function EditPost({ blog, refreshBlogs, closeEditor }) {
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);
  const [loading, setLoading] = useState(false);

  const updatePost = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await axios.put(
        `http://localhost:5000/api/blogs/${blog._id}`,
        {
          title,
          content,
        },
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      refreshBlogs();
      closeEditor();
    } catch (error) {
      alert("Failed to update post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={updatePost}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 600, display: "flex", alignItems: "center", gap: "8px" }}>
          <i className="fas fa-edit" style={{ color: "var(--warning)" }}></i>
          Edit Post
        </h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={closeEditor}>
          <i className="fas fa-times"></i> Cancel
        </button>
      </div>

      <div className="form-group">
        <label htmlFor="edit-title">Title</label>
        <input
          id="edit-title"
          type="text"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="edit-content">Content</label>
        <textarea
          id="edit-content"
          className="form-control"
          rows="6"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1 }}>
          <i className={`fas ${loading ? "fa-spinner fa-spin" : "fa-save"}`}></i>
          {loading ? "Saving..." : "Update Post"}
        </button>
        <button type="button" className="btn btn-secondary" onClick={closeEditor}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EditPost;