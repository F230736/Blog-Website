const Blog = require("../models/Blog");

exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const blog = new Blog({
      title,
      content,
      author: req.user.id,
    });

    await blog.save();

    // Populate author details before sending response
    const populatedBlog = await Blog.findById(blog._id)
      .populate("author", "_id username");

    res.status(201).json(populatedBlog);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "_id username")
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found"
      });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only edit your own posts"
      });
    }

    blog.title = title;
    blog.content = content;

    await blog.save();

    const updatedBlog = await Blog.findById(blog._id)
      .populate("author", "_id username");

    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found"
      });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own posts"
      });
    }

    await blog.deleteOne();

    res.json({
      message: "Blog deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};