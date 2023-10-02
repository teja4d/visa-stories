import { NextApiRequest, NextApiResponse } from "next";

import firebaseAdmin from "@/lib/firebase/firebaseAdmin";
import { InterviewData } from "@/lib/InterviewsdataTypes";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InterviewData[]>
) {
  try {
    const db = firebaseAdmin;

    const consulate =
      req.query.consulate && typeof req.query.consulate === "string"
        ? req.query.consulate
        : "";
    //split at ,
    const consulateList = consulate.split(",");
    const outcome =
      req.query.outcome && typeof req.query.outcome === "string"
        ? req.query.outcome
        : "";
    //split at ,
    const outcomeList = outcome.split(",");
    const years =
      req.query.year && typeof req.query.year === "string"
        ? req.query.year
        : "";
    //split at ,
    const yearsList = years.split(",");

    const jobList =
      req.query.job && typeof req.query.job === "string"
        ? req.query.job
        : "";
    const search =
      req.query.search && typeof req.query.search === "string"
        ? req.query.search
        : "";

    //add limit and offset to ref
    const ref = db
      .ref("visa-stories-api")
      .orderByKey()

    const snapshot = await ref.once("value");

    let interviewsList: InterviewData[] = [];
    snapshot.forEach((childSnapshot) => {
      const user: InterviewData = {
        id: childSnapshot.val().id,
        interview_details: childSnapshot.val().interview_details,
        exam_details: childSnapshot.val().exam_details,
        education_details: childSnapshot.val().education_details,
        job_details: childSnapshot.val().job_details,
        conversation: childSnapshot.val()
          .conversations,
      };
      interviewsList.push(user);
    });

    //filter by consulate
    if (consulateList.length > 0 && consulate !== "All" && consulate !== "undefined") {
      interviewsList = interviewsList.filter((item) => consulateList.includes(item.interview_details.interview_city))
    }

    //filter by outcome
    if (outcomeList.length > 0 && outcome !== "All" && outcome !== "undefined") {
      interviewsList = interviewsList.filter((item) =>
        outcomeList.includes(item.interview_details.interview_outcome)
      );
    }

    //filter by years
    if (yearsList.length > 0 && years !== "All" && years !== "undefined") {
      interviewsList = interviewsList.filter((item) =>
        yearsList.includes(item.interview_details.interview_date.toString())
      );
    }
    //filter by search
    if (search !== "" && search !== "All" && search !== "undefined") {
      interviewsList = interviewsList.filter((item) => item.interview_details.university.toLowerCase()
        .includes(search.toLowerCase())
      );
    }
    if (jobList !== "" && jobList !== "All" && jobList !== "undefined") {

      if (jobList === "0") {
        interviewsList = interviewsList.filter((item) => +item.job_details.job_years === 0);
      }
      else {
        const [minDuration, maxDuration] = jobList.split(",").map(Number);
        interviewsList = interviewsList.filter((item) =>
          +item.job_details.job_years >= minDuration && +item.job_details.job_years <= maxDuration
        );
      }
    }
    res.status(200).json(interviewsList);
  } catch (error) {
    res.status(500);
  }
}
