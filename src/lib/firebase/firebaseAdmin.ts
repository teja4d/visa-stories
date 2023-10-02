
import admin from "firebase-admin";

import serviceAccount from "@/constant/serviceKey.json";

if(!admin.apps.length){
  try{
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: serviceAccount.project_id,
        clientEmail: serviceAccount.client_email,
        privateKey: serviceAccount.private_key,
      }),
      databaseURL: "https://visa-stories-default-rtdb.asia-southeast1.firebasedatabase.app"
  });
  }
  catch(error){
    console.log("Firebase admin initialization error", error);
  }
}

export default admin.database();
