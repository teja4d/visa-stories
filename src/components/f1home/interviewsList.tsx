import { InterviewDataFields } from 'models/InterviewDataSchema';
import { Types } from 'mongoose';
import React, { useEffect, useRef, useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { MdOutlineFilterList } from 'react-icons/md';
import InfiniteScroll from 'react-infinite-scroll-component';

import useMobile from '@/hooks/useMobile';
import useScrollMemory from '@/hooks/useScrollMemory';

import Button from '@/components/buttons/Button';
import DropDown from '@/components/drop-down';
import PostCard from '@/components/post-card/post-card';
import PostCardSkeleton from '@/components/post-card/post-card-skeleton';
import SearchBar from '@/components/search-bar';

type Props = {
  details: InterviewDataFields[] | undefined;
  loading: boolean;
  handleLoadMore: () => void;
  handleClearFilters: () => void;
  handleFilter: () => void;
  showFiltersResult: boolean;
  resultsFound?: number;
  handleLikeAndComment: (id: Types.ObjectId) => void;
};

function InterviewsList({
  details,
  loading = false,
  handleLoadMore,
  showFiltersResult,
  handleClearFilters,
  handleFilter,
  handleLikeAndComment,
}: Props) {
  useScrollMemory();
  const [hasMore, setHasMore] = useState(true);
  const [currentPosition, setCurrentPosition] = useState(0);
  const isMobile = useMobile();
  const listRef = useRef<HTMLDivElement>(null);

  const handleLoadMoreButton = () => {
    handleLoadMore();
    if (listRef.current) {
      setCurrentPosition(listRef.current.scrollHeight);
    }
  };

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = currentPosition;
    }
  }, [currentPosition, details]);

  return (
    <div className='min-h-screen bg-gray-100 px-0 sm:px-0  lg:px-2'>
      <div className='mt-2 block'>
        <SearchBar />
      </div>
      <div className=' mt-1 flex justify-between'>
        <button
          onClick={handleFilter}
          className='mx-1 flex rounded bg-sky-200 px-2 text-white sm:flex lg:hidden '
        >
          <MdOutlineFilterList className='mt-1 h-6 w-7 text-sky-700' />
          <p className='mx-1 mt-1.5 text-sky-700'>Filters</p>
        </button>
        {!loading && showFiltersResult ? (
          <div className='mt-1 flex'>
            <div
              onClick={handleClearFilters}
              className='roundedpx-2 py-0. group inline-flex items-center'
            >
              <span className='cursor-pointer text-xs text-sky-700 underline group-hover:text-sky-800 '>
                Clear filters
              </span>
            </div>
          </div>
        ) : (
          <p></p>
        )}
        <DropDown />
      </div>
      {details && details.length === 0 && 
      <div className='m-2 rounded border border-red-100 bg-red-100 p-4'>
        <p className='mb-1 text-center'>
          Oops, it appears there are no visa interview posts to display at the moment. 🌐✈️ How about adjusting your search filters to unlock the information you're seeking? Feel free to tailor your search and embark on your visa interview journey once more! 🌟🌍🔍
        </p>
      </div>}
      {isMobile && details && details.length > 0 && (
        <InfiniteScroll
          dataLength={details?.length || 10}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<PostCardSkeleton />}
          endMessage={<p>No more items to load</p>}
        >
          <div className='overflow-y-auto'>
            {details?.map((interview_list, i) => {
              if (!details) {
                return null;
              }
              return (
                <div key={i} className='my-2'>
                  <PostCard
                    handleLikeAndComment={handleLikeAndComment}
                    details={interview_list}
                  />
                </div>
              );
            })}
            {loading && <PostCardSkeleton />}
          </div>
        </InfiniteScroll>
      )}
      {!isMobile && (
        <div className='overflow-y-auto' ref={listRef}>
          {details?.map((interview_list, i) => {
            if (!details) {
              return null;
            }
            return (
              <div key={i} className='my-2'>
                <PostCard
                  handleLikeAndComment={handleLikeAndComment}
                  details={interview_list}
                />
              </div>
            );
          })}
          {loading && <PostCardSkeleton />}
          <div className='my-2 flex justify-center'>
            {details && details.length > 0 && (
              <Button onClick={handleLoadMoreButton} isLoading={loading}>
                Load more
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default InterviewsList;
