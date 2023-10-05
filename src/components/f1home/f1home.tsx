import { InterviewDataFields } from 'models/InterviewDataSchema';
import { Types } from 'mongoose';
import { useRouter } from 'next/router';
import React, { FC, useEffect } from 'react';

import { FilterProps} from '@/lib/InterviewsdataTypes';
import useMobile from '@/hooks/useMobile';

import BottomDrawer from '@/components/bottom-drawer';
import { FiltersCard } from '@/components/f1home/filters-card';
import InterviewsList from '@/components/f1home/interviewsList';
import MainScreen from '@/components/layout/MainScreen';
import PostCardSkeleton from '@/components/post-card/post-card-skeleton';

import SearchBar from '@/elements/search-bar/search-bar';


interface Props {
  details: InterviewDataFields[];
  title: string;
  onHandleLoadMore: () => void;
  onHandleClearfilters:()=>void;
  consulateFilters: FilterProps[];
  visaOutComeFilters: FilterProps[];
  yearFilters: FilterProps[];
  jobFilters:FilterProps[];
  isFilterLoading:boolean;
  isListLoading:boolean;
  resultsFound?:number;
  handleLikeAndComment:(id:Types.ObjectId) => void;

}

export interface LoadMoreFilters {
  consulate: boolean;
  outcome: boolean;
  year: boolean;
}

const F1HomePage: FC<Props> = ({
  details,
  onHandleLoadMore,
  isFilterLoading,
  isListLoading,
  consulateFilters,
  visaOutComeFilters,
  jobFilters,
  yearFilters,
  resultsFound,
  onHandleClearfilters,
  handleLikeAndComment
}: Props) => {
  const router = useRouter();
  const { query } = router;
  const [showFiltersMobile, setShowFiltersMobile] = React.useState(false);
  const [showFiltersDetails, setShowFiltersDetails] = React.useState(false);
  const isMobile = useMobile();

  useEffect(() => {
    if (query.consulate || query.outcome || query.year || query.search) {
      setShowFiltersDetails(true);
    } else {
      setShowFiltersDetails(false);
    }
  }, [query.consulate, query.outcome, query.year,query.search]);

  const handleFilter = () => {
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
    setShowFiltersMobile(true);
  }

  function handleSearchBar(search:string): void {
    router.push(
      {
        pathname: router.pathname,
        query: {
          ...router.query,
          search: search,
        },
      },
      undefined,
      { shallow: true }
    );
  }

  function handleSelectFilters(): void {
    setShowFiltersMobile(!showFiltersMobile)
  }

  return (
    <MainScreen
      isLoading={isFilterLoading}
      centerSideChildren={
            <InterviewsList
              handleFilter={handleSelectFilters}
              handleClearFilters={onHandleClearfilters}
              handleLoadMore={onHandleLoadMore}
              handleLikeAndComment={handleLikeAndComment}
              details={details}
              loading={isListLoading}
              showFiltersResult={showFiltersDetails}
              resultsFound={resultsFound}
              handleSearchBar={handleSearchBar}
            />
      }
      
      leftSideChildren={
        <FiltersCard
          handleFilters={handleFilter}
          yearFilters={yearFilters}
          visaOutComeFilters={visaOutComeFilters}
          consulateFilters={consulateFilters}
          jobFilters={jobFilters}
        />
      }

      rightSideChildren={
        <div className='bg-sky-100 border border-sky-400 rounded p-4 mt-2'>
          <h4 className='text-center mb-1'>Thankyou!😀</h4>
          We're thrilled to be collecting visa experiences from students like you very soon! 🎉 Share your F1 visa interview experience and be a guiding light for others on their journey. Explore the treasure trove of existing experiences for valuable insights and insider tips. Together, let's empower and inspire each other! Thank you for your unwavering support! 
        {/* <ButtonLink type='submit' href="/f1experience/submit-visa-experience" >
          Share visa experience
        </ButtonLink> */}
      </div>}

      centerLoading={<div className='sm:px-0 lg:px-2'>
                        <div className='mt-2'>
                        {!isMobile && <SearchBar handleSearch={handleSearchBar}/>}
                        </div>
                        <div className='mt-2 mx-2 h-6 bg-gray-200 rounded-sm'>
                        </div>
                          {Array(3)
                            .fill(0)
                            .map((x, i) => (
                              <PostCardSkeleton key={i} />
                            ))}
                       </div>}>
        
      {isMobile &&
      <BottomDrawer
        show={showFiltersMobile}
        handleClose={()=>setShowFiltersMobile(false)}
        handleClear={onHandleClearfilters}
      >
        <FiltersCard
          handleFilters={handleSelectFilters}
          yearFilters={yearFilters}
          visaOutComeFilters={visaOutComeFilters}
          jobFilters={jobFilters}
          consulateFilters={consulateFilters}
        />
      </BottomDrawer>}
    </MainScreen>
  );
};

export default F1HomePage;
