import mongoose, { Document, Model, Schema } from 'mongoose';

export interface LikeAndComment extends Document {
  interviewId: mongoose.Types.ObjectId;
  type: "like" | "comment";
  content: string;
  createdAt: Date;
  likes: number; // Changed the type to number
  comments: string[];
}

// Define the combined Like and Comment schema
const likeAndCommentSchema = new Schema<LikeAndComment>({
  interviewId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InterviewDataFields', // Reference to the User model
    required: true,
  },
  type: {
    type: String,
    enum: ['like', 'comment'],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  likes: {
    type: Number, // Changed the type to Number
    default: 0,
  },
  comments: [
    {
      type: String,
    },
  ],
});

// Create the LikeAndComment model
const LikeAndComment: Model<LikeAndComment> = mongoose.models.likeandcomments ?? mongoose.model<LikeAndComment>('LikeAndComments', likeAndCommentSchema);

export default LikeAndComment;
