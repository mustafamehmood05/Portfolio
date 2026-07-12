import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    ip: String,
    userAgent: String,
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);