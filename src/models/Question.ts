import mongoose, { Schema, Document, Model } from "mongoose";

export interface IQuestion extends Document {
  title: string;
  category: "DSA" | "AI" | "Aptitude" | "Resume-Based";
  questionText: string;
  idealSolution: string;
  myAnswer: string;
  hasCode: boolean;
  language: string;
  code: string;
  createdAt: Date;
}

const QuestionSchema = new Schema<IQuestion>(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["DSA", "AI", "Aptitude", "Resume-Based"],
    },
    questionText: { type: String, required: true },
    idealSolution: { type: String, required: true },
    myAnswer: { type: String, default: "" },
    hasCode: { type: Boolean, default: false },
    language: { type: String, default: "" },
    code: { type: String, default: "" },
  },
  { timestamps: true }
);

const Question: Model<IQuestion> =
  mongoose.models.Question || mongoose.model<IQuestion>("Question", QuestionSchema);

export default Question;
