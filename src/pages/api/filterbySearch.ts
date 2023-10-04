// pages/api/filterData.ts
import { InterviewDataFields, InterviewDataModel } from 'models/InterviewDataSchema';
import type { NextApiRequest, NextApiResponse } from 'next';

import connectDB from '@/database/db';

async function handler(req: NextApiRequest, res: NextApiResponse<InterviewDataFields[]>) {
    connectDB();
    const searchString =
    req.query.search && typeof req.query.search === 'string'
      ? req.query.search
      : '';
    try {
      const results = await InterviewDataModel.find({
        fieldName: { $regex: searchString, $options: 'i' },
      }).exec();
      res.status(200).json(results);
    } catch (error) {
      res.status(500)
    }
  }

export default handler;
