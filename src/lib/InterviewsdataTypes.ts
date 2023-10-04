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
  question:string,
  answer:string
}