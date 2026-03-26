import mongoose from "mongoose";

const socialSchema = new mongoose.Schema(
  {
    label: String,
    url: String,
    icon: String,
  },
  { _id: false }
);

const skillCategorySchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    items: [String],
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    period: String,
    techStack: String,
    githubUrl: String,
    summary: String,
    highlights: [String],
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const timelineSchema = new mongoose.Schema(
  {
    org: String,
    location: String,
    title: String,
    detail: String,
    period: String,
    bullets: [String],
  },
  { _id: false }
);

const certificateSchema = new mongoose.Schema(
  {
    name: String,
    issuer: String,
    period: String,
    linkLabel: String,
    linkUrl: String,
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, default: "main" },
    profile: {
      name: String,
      headline: String,
      bio: String,
      email: String,
      phone: String,
      location: String,
      avatarInitials: String,
      cvUrl: String,
    },
    socials: [socialSchema],
    skills: [skillCategorySchema],
    projects: [projectSchema],
    education: [timelineSchema],
    training: [timelineSchema],
    certificates: [certificateSchema],
    extracurricular: [
      {
        title: String,
        period: String,
        description: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Portfolio", portfolioSchema);
