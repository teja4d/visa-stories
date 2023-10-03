import LikeAndComment from "models/LikeAndComments";
import { NextApiRequest, NextApiResponse } from "next";

import connectDB from "@/database/db";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Connect to the MongoDB database
    await connectDB();

    const { documentId, isCommentType, content } = req.body;
    //console.log(req.body)
    // Construct the update object based on the type
    const updateObject = isCommentType
      ? {
        $set:{
          interviewId: documentId },
          $inc: { likes: 0 }, // No change to likes for comments
          $push: { comments: content }, // Add the comment
        }
      : {
        //assign documentid to interviewId
        $set:{
          interviewId: documentId },
          $inc: { likes: 1 }, // Increment likes for likes
          $push: { comments: [] }, // Initialize an empty comments array for likes
        };

    // Update the document, creating it if it doesn't exist
    const updatedDocument = await LikeAndComment.findOneAndUpdate(
      updateObject,
      { upsert: true, new: true }
    );
     // console.log(updatedDocument)
    return res.status(200).json(updatedDocument);
  } catch (error) {
    //console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}