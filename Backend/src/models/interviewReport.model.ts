import mongoose, { Schema, Document, Model } from "mongoose";

/* -------------------- Sub Schemas Types -------------------- */

export interface ITechnicalQuestion {
  question: string;
  intention: string;
  answer: string;
}

const technicalQuestionSchema = new Schema<ITechnicalQuestion>(
  {
    question: {
      type: String,
      required: [true, "Technical question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  { _id: false }
);

export interface IBehavioralQuestion {
  question: string;
  intention: string;
  answer: string;
}

const behavioralQuestionSchema = new Schema<IBehavioralQuestion>(
  {
    question: {
      type: String,
      required: [true, "Technical question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  { _id: false }
);

export interface ISkillGap {
  skill: string;
  severity: "low" | "medium" | "high";
}

const skillGapSchema = new Schema<ISkillGap>(
  {
    skill: {
      type: String,
      required: [true, "Skill is required"],
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is required"],
    },
  },
  { _id: false }
);

export interface IPreparationPlan {
  day: number;
  focus: string;
  tasks: string[];
}

const preparationPlanSchema = new Schema<IPreparationPlan>(
  {
    day: {
      type: Number,
      required: [true, "Day is required"],
    },
    focus: {
      type: String,
      required: [true, "Focus is required"],
    },
    tasks: [
      {
        type: String,
        required: [true, "Task is required"],
      },
    ],
  },
  { timestamps: false }
);

/* -------------------- Main Document Type -------------------- */

export interface IInterviewReport extends Document {
  jobDescription: string;
  resume?: string;
  selfDescription?: string;
  matchScore?: number;
  technicalQuestions: ITechnicalQuestion[];
  behavioralQuestions: IBehavioralQuestion[];
  skillGaps: ISkillGap[];
  preparationPlan: IPreparationPlan[];
  user?: mongoose.Types.ObjectId;
  title: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/* -------------------- Main Schema -------------------- */

const interviewReportSchema = new Schema<IInterviewReport>(
  {
    jobDescription: {
      type: String,
      required: [true, "Job description is required"],
    },
    resume: {
      type: String,
    },
    selfDescription: {
      type: String,
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    title: {
      type: String,
      required: [true, "Job title is required"],
    },
  },
  {
    timestamps: true,
  }
);

/* -------------------- Model -------------------- */

const interviewReportModel: Model<IInterviewReport> =
  mongoose.model<IInterviewReport>("InterviewReport", interviewReportSchema);

export default interviewReportModel;