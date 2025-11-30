// models/Post.ts
import mongoose, { Document, Schema } from "mongoose";

export interface IPost extends Document {
  title: string;
  content: string;
  status: "draft" | "published";
  author: mongoose.Types.ObjectId;
  publishDate?: Date;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const postSchema = new Schema<IPost>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    content: { type: String, required: true },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    publishDate: { type: Date },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// CORRECT MODERN SYNTAX – NO next() needed!
postSchema.pre("save", function () {
  if (this.isModified("status") && this.status === "published" && !this.publishDate) {
    this.publishDate = new Date();
  }
});

export default mongoose.models.Post || mongoose.model<IPost>("Post", postSchema);