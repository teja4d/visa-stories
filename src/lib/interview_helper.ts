import { collection, doc, getDoc, getDocs, limit, orderBy, query } from "@firebase/firestore";

import { db } from "@/lib/firebase/firebase";
import { InterviewData } from "@/lib/InterviewsdataTypes";

import { InterviewsListProps } from "@/pages/f1visa";

export async function getInterviewsList(limitCount?: number): Promise<InterviewsListProps[] | null> {
  const LIMIT = 10;
  const usersRef = collection(db, 'interviews');
  let queryRef = query(usersRef, orderBy('$key'));

  if (limitCount) {
    queryRef = query(queryRef, limit(limitCount));
  } else {
    queryRef = query(queryRef, limit(LIMIT));
  }

  const querySnapshot = await getDocs(queryRef);
  const data: InterviewsListProps[] = querySnapshot.docs.map((doc) => ({
    id: doc.data().id,
    interview_details: doc.data().interview_details,
  }));

  if (data.length > 0) {
    return data;
  } else {
    return null;
  }
}

export async function getInterviewDetailsbyId(id: number): Promise<InterviewData | null> {
  //get document by id
  const docRef = doc(db, "interviews", id.toString());
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    //return data
    return docSnap.data() as InterviewData;
  } else {
    return null;
  }
}