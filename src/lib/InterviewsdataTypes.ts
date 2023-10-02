export interface InterviewData {
  id: number;
  interview_details: InterviewDetails;
  exam_details: ExamDetails;
  education_details: EducationDetails;
  job_details: JobDetails;
  conversation: InterviewConversationDetail[];
}

export interface EducationDetails {
  grad_level: string;
  grad_major: string;
  grad_gpa: string;
  grad_institute: string;
  grad_country: string;
}

export interface ExamDetails {
  exam_type: string;
  exam_score: string;
  english_test_type: string;
  english_test_score: string;
}

export interface InterviewConversationDetail {
  vo: string;
  me: string;
}

export interface InterviewDetails {
  interview_date: Date;
  interview_time: string;
  interview_city: string;
  interview_country: string;
  visa_attempt_number: string;
  interview_outcome: string;
  university: string;
}

export interface JobDetails {
  job_type: string;
  job_years: string;
}

export interface FilterProps {
  label: string,
  value: string,
  checked: boolean,
  id: number,
  count: number
}

export enum CONSULATES {
  DELHI = "Delhi",
  MUMBAI = "Mumbai",
  CHENNAI = "Chennai",
  HYDERABAD = "Hyderabad",
  KOLKATA = "Kolkata",
  OTHERS = "Others"
}

export enum VISA_OUTCOME {
  APPROVED = "Approved",
  REJECTED = "Rejected"
}

export enum VISA_YEAR {
  YEAR_2023 = "2023",
  YEAR_2022 = "2022",
  YEAR_2021 = "2021",
  YEAR_2020 = "2020",
  YEAR_2019 = "2019",
  YEAR_2018 = "2018",
}

export interface CityCount {
  city: string,
  count: number
}

export interface VisaDocuments {
  id:           string;
  documentName: string;
  documentsList:   VisaDocument[];
}

export interface VisaDocument {
  id:    number | string;
  label: string;
}

export interface Questions{
  questions:string[]
}