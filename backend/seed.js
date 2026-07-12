import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Project from "./models/Project.js";

dotenv.config();

const seed = [
  {
    title: "E-Commerce Storefront",
    description: "Full-stack MERN store with product catalog, cart, checkout, and admin dashboard.",
    tags: ["React", "Node", "Express", "MongoDB", "Tailwind"],
    demo: "https://example.com",
    repo: "https://github.com/",
    featured: true,
    order: 1,
  },
  {
    title: "Personal Portfolio v1",
    description: "Responsive portfolio with animated sections and a contact form backed by Nodemailer.",
    tags: ["React", "Tailwind", "Nodemailer"],
    demo: "https://example.com",
    repo: "https://github.com/",
    order: 2,
  },
  {
    title: "Landing Page Kit",
    description: "Reusable landing page templates with clean UI, forms, and micro-animations.",
    tags: ["React", "Framer Motion", "Figma"],
    demo: "https://example.com",
    repo: "https://github.com/",
    order: 3,
  },
];

(async () => {
  try {
    await connectDB();
    await Project.deleteMany({});
    await Project.insertMany(seed);
    console.log(`✅ Seeded ${seed.length} projects`);
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();