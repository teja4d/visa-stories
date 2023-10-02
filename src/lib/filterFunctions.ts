import { endAt, equalTo, get, getDatabase, limitToFirst, orderByChild, query, ref, startAt } from 'firebase/database';

import { initFirebase } from '@/lib/firebase/firebase';

import { InterviewsListProps } from '@/pages/f1visa';


export async function getFilterByConsulates(names: string[] | string, lastId?: number) {
  initFirebase();
  const db = getDatabase();
  const filteredList: InterviewsListProps[] = [];
  //convert string to string array
  if (!names) {
    const filteredQuery = query(ref(db, 'interviews5'), limitToFirst(lastId || 15));
    const snapshot = await get(filteredQuery);
    if (snapshot.exists()) {
      snapshot.forEach((childSnapshot) => {
        const user = childSnapshot.val();
        filteredList.push(user);
      })
    }
  }
  else {
    if (typeof names === "string") {
      names = [names];
    }
    for (const x of names) {
      const filteredQuery = query(ref(db, 'interviews5'), orderByChild('interview_details/interview_city'), equalTo(x), limitToFirst(lastId || 15));
      const outComeQuery = query(ref(db, 'interviews5'), orderByChild('interview_details/interview_outcome'), equalTo(x), limitToFirst(lastId || 15));
      const snapshot = await get(filteredQuery);
      if (snapshot.exists()) {
        snapshot.forEach((childSnapshot) => {
          const user = childSnapshot.val();
          filteredList.push(user);
        })
      }
    }
  }
  if (filteredList.length > 0) {
    return filteredList;
  } else {
    return null;
  }

}

export async function getUniversitiesBySearch(searchTerm: string) {
  initFirebase();
  const db = getDatabase();
  const filteredList: InterviewsListProps[] = [];
  const filteredQuery = query(ref(db, 'interviews5'), orderByChild('interview_details/interview_university'), startAt(`${searchTerm}`), endAt(`${searchTerm}\uf8ff`), limitToFirst(15));
  const snapshot = await get(filteredQuery);
  if (snapshot.exists()) {
    snapshot.forEach((childSnapshot) => {
      const user = childSnapshot.val();
      filteredList.push(user);
    })
  }
  if (filteredList.length > 0) {
    return filteredList;
  }
  else {
    return null;
  }

}