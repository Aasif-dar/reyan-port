import mongoose, { Schema, models, model } from "mongoose";

const ProjectSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },
    thumbnail: {
      type: String,
      default: "",
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },

    gallery: [
      {
        image: {
          type: String,
          required: true,
          trim: true,
        },

        title: {
          type: String,
          default: "",
          trim: true,
        },

        description: {
          type: String,
          default: "",
          trim: true,
        },

        alt: {
          type: String,
          default: "",
          trim: true,
        },
      },
    ],

    year: {
      type: Number,
      required: true,
      min: 1900,
    },

    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Indexes
ProjectSchema.index({ slug: 1 }, { unique: true });
ProjectSchema.index({ featured: 1 });
ProjectSchema.index({ year: -1 });

const Project =
  models.Project || model("Project", ProjectSchema);

export default Project;