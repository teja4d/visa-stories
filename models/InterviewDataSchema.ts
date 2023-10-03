import mongoose, { Model,Schema } from 'mongoose';

// Define the fields for the InterviewDetails interface
export interface InterviewDetailsFields {
  interview_date: Date;
  interview_time: string;
  interview_city: string;
  interview_country: string;
  visa_attempt_number: string;
  interview_outcome: string;
  university: string;
}

// Define the fields for the EducationDetails interface
export interface EducationDetailsFields {
  grad_level: string;
  grad_major: string;
  grad_gpa: string;
  grad_institute: string;
  grad_country: string;
}

// Define the fields for the ExamDetails interface
export interface ExamDetailsFields {
  exam_type: string;
  exam_score: string;
  english_test_type: string;
  english_test_score: string;
}

// Define the fields for the InterviewConversationDetail interface
export interface InterviewConversationDetailFields {
  vo: string;
  me: string;
}

// Define the fields for the InterviewData interface
export interface InterviewDataFields {
  _id: mongoose.Types.ObjectId;
  interview_details: InterviewDetailsFields;
  exam_details: ExamDetailsFields;
  education_details: EducationDetailsFields;
  job_details: JobDetailsFields;
  conversations: InterviewConversationDetailFields[];
}

// Define the fields for the JobDetails interface
export interface JobDetailsFields {
  job_type: string;
  job_years: string;
}

// Create Mongoose schemas for each interface
const interviewDetailsSchema = new Schema<InterviewDetailsFields>({
  interview_date: { type: Date, required: true },
  interview_time: String,
  interview_city: String,
  interview_country: String,
  visa_attempt_number: String,
  interview_outcome: String,
  university: String,
});

const educationDetailsSchema = new Schema<EducationDetailsFields>({
  grad_level: String,
  grad_major: String,
  grad_gpa: String,
  grad_institute: String,
  grad_country: String,
});

const examDetailsSchema = new Schema<ExamDetailsFields>({
  exam_type: String,
  exam_score: String,
  english_test_type: String,
  english_test_score: String,
});

const interviewConversationDetailSchema = new Schema<InterviewConversationDetailFields>({
  vo: String,
  me: String,
});

const interviewDataSchema = new Schema<InterviewDataFields>({
  _id: mongoose.Types.ObjectId,
  interview_details: interviewDetailsSchema,
  exam_details: examDetailsSchema,
  education_details: educationDetailsSchema,
  job_details: {
    job_type: String,
    job_years: String,
  },
  conversations: [interviewConversationDetailSchema],
});
// Check if the model already exists
let InterviewDataModel: Model<InterviewDataFields>;

if (mongoose.models.interviewsdatas) {
  // If the model already exists, use it
  InterviewDataModel = mongoose.models.interviewsdatas as Model<InterviewDataFields>;
} else {
  // Model doesn't exist, so create it
  InterviewDataModel = mongoose.model<InterviewDataFields>('interviewsdatas', interviewDataSchema);
}
// Create Mongoose models using the schemas
export { InterviewDataModel };

