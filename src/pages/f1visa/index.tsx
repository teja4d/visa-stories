import {
  InterviewDataFields,
  InterviewDetailsFields,
} from 'models/InterviewDataSchema';
import { Types } from 'mongoose';
import { GetStaticProps, NextPage } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { SWRResponse } from 'swr';

import { FilterProps } from '@/lib/InterviewsdataTypes';
import { useInterviewData } from '@/hooks/useInterviews';

import F1HomePage from '@/components/f1home/f1home';
import DefaultLayout from '@/components/layout/Layout';

import fetchCitiesCount from '@/utilities/consulateHelperFunction';
import fetchInterviewDataWithPagination from '@/utilities/intervieslistHelperFunction';
import fetchVisaOutcomesCount from '@/utilities/outcomeHelperFunction';
import fetchYearsCount from '@/utilities/yearcountHelperFunction';

interface Props {
  details: InterviewDataFields[];
  title: string;
  filtersCount: {
    consulateCount: FilterProps[];
    visaOutComeCount: FilterProps[];
    yearCount: FilterProps[];
  };
}

export interface InterviewsListProps {
  interview_details: InterviewDetailsFields;
  id: number;
}
[];

const Index: NextPage<Props> = ({ details, title, filtersCount }: Props) => {
  const [interviewList, setInterviewList] =
    useState<InterviewDataFields[]>(details);
  const [offset, setOffset] = useState(10);
  const [isFilterMode, setIsFilterMode] = useState(false);
  const [filteredData, setFilteredData] = useState<InterviewDataFields[]>();
  const [searchedData, setSearchedData] = useState<InterviewDataFields[]>();
  const [isSearched, setIsSearched] = useState(false);
  const jobFilters: FilterProps[] = [
    {
      id: 0,
      label: 'No exp',
      value: '0',
      count: 0,
      checked: false,
    },
    {
      id: 5,
      label: '< 1 year',
      value: '0.1,1',
      count: 0,
      checked: false,
    },
    {
      id: 1,
      label: '1-2 years',
      value: '1,2',
      count: 0,
      checked: false,
    },
    {
      id: 2,
      label: '3-5 years',
      value: '3,5',
      count: 0,
      checked: false,
    },
    {
      id: 3,
      label: ' > 5 years',
      value: '5,99',
      count: 0,
      checked: false,
    },
  ];
  const router = useRouter();
  const pageSize = 10;

  const { data, isLoading }: SWRResponse<InterviewDataFields[], Error> =
    useInterviewData<InterviewDataFields[] | undefined>(
      !isFilterMode ? `/api/interviewslist?offset=${offset}` : ''
    );

  const {
    data: filterData,
    isLoading: isFilterLoading,
  }: SWRResponse<InterviewDataFields[], Error> = useInterviewData<
    InterviewDataFields[] | undefined
  >(
    isFilterMode && !filteredData
      ? `/api/filterinterviewsdata?consulate=${router.query.consulate}&outcome=${router.query.outcome}&year=${router.query.year}&job=${router.query.job}&search=${router.query.search}`
      : ''
  );

  const {
    data: searchData,
    isLoading: isSearchLoading,
  }: SWRResponse<InterviewDataFields[], Error> = useInterviewData<
    InterviewDataFields[] | undefined
  >(
    isSearched && router.query.search
      ? `/api/filterinterviewsdata?consulate=${router.query.consulate}&outcome=${router.query.outcome}&year=${router.query.year}&job=${router.query.job}&search=${router.query.search}`
      : ''
  );

  useEffect(() => {
    if (
      router.query.consulate ||
      router.query.outcome ||
      router.query.year ||
      router.query.job
    ) {
      setFilteredData(undefined);
      setIsFilterMode(true);
    }
  }, [
    router.query.consulate,
    router.query.job,
    router.query.outcome,
    router.query.year,
  ]);

  useEffect(() => {
    if (router.query.search) {
      setIsSearched(true);
      setSearchedData(undefined);
    }
  }, [router.query.search]);

  useEffect(() => {
    if (data) {
      setInterviewList((prevData) => {
        if (prevData) {
          return [...prevData, ...data];
        }
        return data;
      });
    }
  }, [data]);

  useEffect(() => {
    if (filterData) {
      setFilteredData(filterData);
    }
  }, [filterData]);

  useEffect(() => {
    if (searchData) {
      setSearchedData(searchData);
    }
  }, [searchData]);

  useEffect(() => {
    if (isFilterMode && filteredData) {
      setInterviewList(filteredData.slice(0, pageSize));
    }
  }, [isFilterMode, filteredData]);

  useEffect(() => {
    if (isSearched && searchedData) {
      setInterviewList(searchedData.slice(0, pageSize));
    }
  }, [isSearched, searchedData]);

  //if sorting avaialable in query sort
  const sorting = router.query.sortby;
  useEffect(() => {
    if (sorting) {
      setInterviewList((prevData) => {
        if (prevData) {
          return [...prevData].sort((a, b) => {
            if (sorting === 'latest') {
              return (
                new Date(b.interview_details.interview_date).getTime() -
                new Date(a.interview_details.interview_date).getTime()
              );
            } else if (sorting === 'oldest') {
              return (
                new Date(a.interview_details.interview_date).getTime() -
                new Date(b.interview_details.interview_date).getTime()
              );
            } else if (sorting === 'visaattempts') {
              return (
                parseInt(b.interview_details.visa_attempt_number),
                parseInt(a.interview_details.visa_attempt_number)
              );
            }
            return 0;
          });
        }
        return prevData;
      });
    }
  }, [sorting]);

  const handleLoadMore = () => {
    setOffset((prev) => prev + 10);
    const endIndex = offset + pageSize;
    if (isFilterMode) {
      if (filteredData) {
        setInterviewList(filteredData.slice(0, endIndex));
      }
    }
    if (isSearched) {
      if (searchedData) {
        setInterviewList(searchedData.slice(0, endIndex));
      }
    }
  };

  const onHandleClearfilters = () => {
    setIsFilterMode(false);
    router.push(
      {
        pathname: router.pathname,
        query: {},
      },
      undefined,
      { shallow: true }
    );
    //set static old data
    setInterviewList(details);
    setOffset(10);
    setFilteredData(undefined);
  };

  const onHandleFilters = () => {
    //handle apply filters button
  };

  const handleLikeAndComment = async (id: Types.ObjectId) => {
    console.log('called');
    await fetch('/api/likeandcomments', {
      method: 'PUT',
      body: JSON.stringify({
        documentId: id,
        isComentType: false,
        conetent: '',
      }),
    });
  };

  return (
    <DefaultLayout seoProps={{ title: title }}>
      <F1HomePage
        onHandleFilters={onHandleFilters}
        details={interviewList}
        resultsFound={filteredData?.length || searchData?.length}
        title={title}
        onHandleLoadMore={handleLoadMore}
        onHandleClearfilters={onHandleClearfilters}
        isListLoading={isLoading}
        isFilterLoading={isFilterLoading || isSearchLoading}
        consulateFilters={filtersCount.consulateCount}
        visaOutComeFilters={filtersCount.visaOutComeCount}
        yearFilters={filtersCount.yearCount}
        jobFilters={jobFilters}
        handleLikeAndComment={handleLikeAndComment}
      />
    </DefaultLayout>
  );
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  const pageSize = 10;
  const offset = '0'; // You can change this default offset value if needed
  const dataRes = await fetchInterviewDataWithPagination(offset, pageSize);
  const consulateRes: FilterProps[] = await fetchCitiesCount();
  const outcomeRes: FilterProps[] = await fetchVisaOutcomesCount();
  const yearsCountRes = await fetchYearsCount();

  if (!dataRes || !consulateRes || !outcomeRes || !yearsCountRes) {
    return {
      notFound: true,
    };
  }
  return {
    props: {
      title: 'F1 Visa Interviews',
      details: JSON.parse(JSON.stringify(dataRes)), 
      filtersCount: {
        consulateCount: consulateRes,
        visaOutComeCount: outcomeRes,
        yearCount: yearsCountRes,
      },
    },
    revalidate: 60 * 60,
  };
};

export default Index;
