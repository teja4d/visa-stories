import { InterviewDataFields } from 'models/InterviewDataSchema';
import { Types } from 'mongoose';
import Image from 'next/image';
import notfound from 'public/images/not-found.png';
import React, { useEffect, useRef, useState } from 'react';
import { MdOutlineFilterList } from 'react-icons/md';
import InfiniteScroll from 'react-infinite-scroll-component';

import useMobile from '@/hooks/useMobile';
import useScrollMemory from '@/hooks/useScrollMemory';

import Button from '@/components/buttons/Button';
import DropDown from '@/components/drop-down';
import PostCard from '@/components/post-card/post-card';
import PostCardSkeleton from '@/components/post-card/post-card-skeleton';

import SearchBar from '@/elements/search-bar/search-bar';

type Props = {
  details: InterviewDataFields[] | undefined;
  loading: boolean;
  handleLoadMore: () => void;
  handleClearFilters: () => void;
  handleFilter: () => void;
  showFiltersResult: boolean;
  resultsFound?: number;
  handleLikeAndComment: (id: Types.ObjectId) => void;
  handleSearchBar:(search:string) => void;
};

function InterviewsList({
  details,
  loading = false,
  handleLoadMore,
  showFiltersResult,
  handleClearFilters,
  handleFilter,
  handleLikeAndComment,
  handleSearchBar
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
        <SearchBar handleSearch={handleSearchBar}/>
      </div>
      <div className=' mt-1 flex justify-between'>
        <button
          onClick={handleFilter}
          className='mx-1 flex rounded hover:bg-primary-400 text-sky-700 hover:text-white bg-sky-200 px-2  sm:flex lg:hidden'
        >
          <MdOutlineFilterList className='mt-1 h-6 w-7 ' />
          <p className='mx-1 mt-1.5'>Filters</p>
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
      <div className='m-2 rounded border border-sky-100 bg-sky-100 p-4'>
        <Image src={notfound} alt='notfound'
          width={100}
          height={100}
          className='mx-auto'
          />
        <p className='mb-1 text-center text-gray-500'>
        No visa interview posts available now. Adjust filters to find what you need and continue your visa interview journey! 🌐✈️🌟🌍🔍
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
