import { InterviewDataModel } from 'models/InterviewDataSchema';

import { FilterProps } from '@/lib/InterviewsdataTypes';

import connectDB from '@/database/db';

async function fetchYearsCount(): Promise<FilterProps[]> {
  try {
    await connectDB(); // Connect to your MongoDB

    // Fetch interview data from MongoDB
    const interviewDataList = await InterviewDataModel.find();

    // Get all unique years and count them
    const yearsList = interviewDataList.map(
      (item) => new Date(item.interview_details.interview_date).getFullYear().toString()
    );
    const uniqueYears = [...new Set(yearsList)];

    const yearsCount: FilterProps[] = uniqueYears
      .filter((year) => year === '2022' || year === '2023')
      .map((year, index) => ({
        count: yearsList.filter((item) => item === year).length,
        label: year !== '0' ? year : 'Others',
        value: year,
        checked: false,
        id: index,
      }));

    return yearsCount;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}

export default fetchYearsCount;