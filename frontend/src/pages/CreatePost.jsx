import { useState } from "react";
import axios from "axios";

function CreatePost({ refreshBlogs, closeForm }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);

  const createPost = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await axios.post(
        "http://localhost:5000/api/blogs",
        form,
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      setForm({
        title: "",
        content: "",
      });

      refreshBlogs();
      closeForm();
    } catch (error) {
      alert("Error creating post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={createPost}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 600, display: "flex", alignItems: "center", gap: "8px" }}>
          <i className="fas fa-pen" style={{ color: "var(--primary)" }}></i>
          Create New Post
        </h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={closeForm}>
          <i className="fas fa-times"></i> Cancel
        </button>
      </div>

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          className="form-control"
          placeholder="Enter post title..."
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />
      </div>

      <div className="form-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          className="form-control"
          placeholder="Write your blog content here..."
          rows="6"
          value={form.content}
          onChange={(e) =>
            setForm({
              ...form,
              content: e.target.value,
            })
          }
        />
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
        <i className={`fas ${loading ? "fa-spinner fa-spin" : "fa-paper-plane"}`}></i>
        {loading ? "Publishing..." : "Publish Post"}
      </button>
    </form>
  );
}

export default CreatePost;