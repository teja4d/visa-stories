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
  handleLikeAndComment:(id:Types.ObjectId) => void
};

function InterviewsList({
  details,
  loading = false,
  handleLoadMore,
  showFiltersResult,
  handleClearFilters,
  handleFilter,
  resultsFound,
  handleLikeAndComment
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
      <div className='mx-3 sm:mx-3 lg:mx-0 mt-1 flex justify-between'>
        <button
        onClick={handleFilter}
        className='flex sm:flex lg:hidden bg-sky-400 text-white rounded px-2 mx-1 mt-0.5'><MdOutlineFilterList className='w-7 h-7 mt-1'/><p className='mt-1.5 mx-1 text-md text-white font-semibold'>Filters</p></button>
        {!loading && showFiltersResult ? (
          <div className='mt-1 flex'>
            <button
              onClick={handleClearFilters}
              className='group inline-flex items-center rounded bg-gray-300 px-2 py-0.5 text-gray-600 hover:bg-gray-300 hover:opacity-80 transition-opacity'
            >
              <AiOutlineClose className='mr-1 h-4 w-4 text-gray-500 group-hover:text-gray-800' />
              <span className='text-xs text-gray-600 group-hover:text-gray-800'>
                Clear filters
              </span>
            </button>
            <p className='mx-2 mt-1 text-sm italic text-gray-500'>
              {resultsFound} results found
            </p>
          </div>
        ) : (
          <p></p>
        )}
        <DropDown />
      </div>
      {isMobile && (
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
                  <PostCard handleLikeAndComment={handleLikeAndComment} details={interview_list} />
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
                <PostCard handleLikeAndComment={handleLikeAndComment} details={interview_list} />
              </div>
            );
          })}
          {loading && <PostCardSkeleton />}
          <div className='my-2 flex justify-center'>
            <Button onClick={handleLoadMoreButton} isLoading={loading}>
              Load more
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default InterviewsList;
