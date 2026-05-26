import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Blog from "../models/blog.js";

const router = express.Router();

const uploadDir = path.resolve("./uploads/blogs");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const safeName = file.originalname.replace(ext, "").replace(/\s+/g, "-");
    cb(null, `${Date.now()}-${safeName}${ext}`);
  },
});

const upload = multer({ storage });

// create blog
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, keyword, description } = req.body;

    const imageUrl = req.file
      ? `/uploads/blogs/${req.file.filename}`
      : "";

    const blog = await Blog.create({
      title,
      keyword,
      description,
      imageUrl,
    });

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// list blogs
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// update blog
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { title, keyword, description } = req.body;

    const update = { title, keyword, description };

    if (req.file) {
      update.imageUrl = `/uploads/blogs/${req.file.filename}`;
    }

    const updated = await Blog.findByIdAndUpdate(req.params.id, update, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// delete blog
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Blog.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // best-effort image cleanup
    if (deleted.imageUrl && deleted.imageUrl.startsWith("/uploads/blogs/")) {
      const filePath = path.resolve(
        "./",
        deleted.imageUrl.replace(/^\//, "")
      );
      fs.existsSync(filePath) && fs.unlinkSync(filePath);
    }

    res.json({ message: "Blog Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

