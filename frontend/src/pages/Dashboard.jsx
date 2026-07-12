import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import CreatePost from "./CreatePost";
import EditPost from "./EditPost";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const currentUserId = localStorage.getItem("userId");
  const username = localStorage.getItem("username") || "User";

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/blogs");
      setBlogs(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Theme toggle
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  const deleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/blogs/${id}`, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });
      fetchBlogs();
    } catch (error) {
      alert("You can only delete your own posts");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  // ✅ Function to generate consistent colors based on username
const getAvatarColor = (username) => {
  if (!username) return "#6C63FF"; // Default purple
  
  // Extensive color palette (70+ colors)
  const colors = [
    // Reds & Pinks
    "#FF4757", "#FF6348", "#FF6B6B", "#FF7F50", "#FF8A5C",
    "#FD79A8", "#FF3F34", "#FF5E57", "#FF9FF3", "#E17055",
    "#C44569", "#E15F41", "#CD5C5C", "#DB7093", "#FF69B4",
    
    // Oranges & Yellows
    "#FFA502", "#FDCB6E", "#FFEAA7", "#F9CA24", "#F0932B",
    "#DAA520", "#F0E68C", "#F39C12", "#E67E22", "#D35400",
    
    // Greens & Teals
    "#96CEB4", "#55EFC4", "#00B894", "#00CEC9", "#4ECDC4",
    "#2ECC71", "#27AE60", "#A3CB38", "#32CD32", "#00FA9A",
    "#2E8B57", "#8FBC8F", "#85CDCA", "#7BED9F", "#6AB04C",
    
    // Blues
    "#45B7D1", "#74B9FF", "#54A0FF", "#0984E3", "#6C5CE7",
    "#4169E1", "#6495ED", "#00CED1", "#01A3A4", "#00D2D3",
    "#5F9EA0", "#48DBFB", "#0ABDE3", "#10AC84", "#1DD1A1",
    
    // Purples & Magentas
    "#A29BFE", "#DDA0DD", "#8E44AD", "#9B59B6", "#BE2EDD",
    "#C39BD3", "#F368E0", "#E056A0", "#778BEB", "#546DE5",
    "#574B90", "#9370DB", "#DA70D6", "#E6E6FA", "#D8B4FE",
    
    // Unique Colors
    "#B8A9C9", "#A9CCE3", "#D5F5E3", "#FADBD8", "#FCF3CF",
    "#D2B4DE", "#AEB6BF", "#85C1E9", "#82E0AA", "#F5B7B1",
    "#F8C471", "#82E0AA", "#73C6B6", "#BB8FCE", "#F1948A",
  ];

  // Simple hash function to get consistent index from username
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

  // Calculate stats
  const totalPosts = blogs.length;
  const userPosts = blogs.filter(b => b.author?._id === currentUserId).length;
  const communityPosts = blogs.filter(b => b.author?._id !== currentUserId).length;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="brand">
            <i className="fas fa-pen-fancy"></i>
            <span>BlogPro</span>
          </div>
        </div>
        <div className="header-right">
          <span className="user-greeting">
            <i className="fas fa-user-circle"></i>
            {username}
          </span>
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            <i className={theme === "light" ? "fas fa-moon" : "fas fa-sun"}></i>
          </button>
          <button className="btn btn-secondary btn-sm" onClick={logout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </header>

      <div className="container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-content">
            <h1>
              <i className="fas fa-rocket"></i> Welcome back, {username}!
            </h1>
            <p>Share your thoughts with the world. Write, edit, and manage your blog posts.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            <i className={`fas ${showCreateForm ? "fa-times" : "fa-plus"}`}></i>
            {showCreateForm ? "Close" : "New Post"}
          </button>
        </div>

        {/* Create Post Form */}
        {showCreateForm && (
          <div className="form-wrapper">
            <CreatePost refreshBlogs={fetchBlogs} closeForm={() => setShowCreateForm(false)} />
          </div>
        )}

        {/* Edit Post Form */}
        {editingBlog && (
          <div className="form-wrapper">
            <EditPost
              blog={editingBlog}
              refreshBlogs={fetchBlogs}
              closeEditor={() => setEditingBlog(null)}
            />
          </div>
        )}

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total">
              <i className="fas fa-file-alt"></i>
            </div>
            <div className="stat-info">
              <span className="stat-label">Total Posts</span>
              <span className="stat-value">{totalPosts}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon yours">
              <i className="fas fa-user-edit"></i>
            </div>
            <div className="stat-info">
              <span className="stat-label">Your Posts</span>
              <span className="stat-value">{userPosts}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon community">
              <i className="fas fa-users"></i>
            </div>
            <div className="stat-info">
              <span className="stat-label">Community Posts</span>
              <span className="stat-value">{communityPosts}</span>
            </div>
          </div>
        </div>

        {/* Blog Posts */}
        <div className="blog-section">
          <div className="section-header">
            <h2><i className="fas fa-newspaper"></i> All Blog Posts</h2>
            <span className="post-count">{totalPosts} posts</span>
          </div>

          {loading ? (
            <div className="loading-state">
              <i className="fas fa-spinner fa-spin"></i>
              <p>Loading posts...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-inbox"></i>
              <h3>No posts yet</h3>
              <p>Be the first to create a blog post!</p>
            </div>
          ) : (
            <div className="blog-grid">
              {blogs.map((blog) => {
                const isAuthor = blog.author?._id === currentUserId;
                const authorName = blog.author?.username || "Unknown";
                const avatarColor = getAvatarColor(authorName);
                const initial = authorName[0]?.toUpperCase() || "U";

                return (
                  <div key={blog._id} className="blog-card">
                    <div className="blog-card-header">
                      <div className="author-info">
                        <div 
                          className="author-avatar"
                          style={{ backgroundColor: avatarColor }}
                        >
                          {initial}
                        </div>
                        <div>
                          <span className="author-name">{authorName}</span>
                          <span className="post-date">{formatDate(blog.createdAt)}</span>
                        </div>
                      </div>
                      {isAuthor && (
                        <div className="author-actions">
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setEditingBlog(blog)}
                          >
                            <i className="fas fa-edit"></i> Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteBlog(blog._id)}
                          >
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="blog-card-body">
                      <h3>{blog.title}</h3>
                      <p>{blog.content}</p>
                    </div>
                    <div className="blog-card-footer">
                      <span className={`blog-badge ${isAuthor ? "your-post" : "community-post"}`}>
                        <i className={`fas ${isAuthor ? "fa-user" : "fa-users"}`}></i>
                        {isAuthor ? "Your Post" : "Community"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;