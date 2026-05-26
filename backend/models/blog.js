import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    keyword: { type: String, default: "" },
    description: { type: String, required: true },

    // store relative path like /uploads/blogs/xxxx.jpg
    imageUrl: { type: String, default: "" },

    // optional: friendly url
    slug: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);

