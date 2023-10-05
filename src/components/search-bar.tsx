import { useRouter } from 'next/router';
import { FormEvent, useEffect,useRef, useState } from 'react';
import { FiSearch } from 'react-icons/fi';

import useScrollNav from '@/hooks/useScrollNav';

import Button from '@/components/buttons/Button';

import useMobile from '../hooks/useMobile';

interface Props {
  handleSearch?: (searchText: string) => void;
  handleSearchMobileClick?: () => void;
}

function SearchBar({ handleSearch,handleSearchMobileClick }: Props) {
  const [search, setSearch] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [showMobileSearch, setMobileSearch] = useState(false);
  const router = useRouter();
  const isMobile = useMobile();
  const [showInputField,_] = useScrollNav();

  // useEffect(()=>{
  //   if(!showInputField){
  //     if(searchInputRef.current){
  //       searchInputRef.current.style.transform = 'translateY(-100%)';
  //      // setMobileSearch(false);
  //       //remove the field
  //       // setTimeout(()=>{
  //       //   setMobileSearch(false);
  //       // }
  //       // ,300)
  //       //clearn timeout
  //     }
  //   }
  // },[showInputField])

  // from URL check query search, if true focus the search bar
  useEffect(() => {
    if (router.query.searchBar === 'true' && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [router.query.searchBar]);

  function handleSearchBar(e: FormEvent): void {
    e.preventDefault();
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

    if (handleSearch) {
      handleSearch(search);
    }

  }

  // enable search button if text more than three
  useEffect(() => {
    setIsEnabled(search.length > 3);
  }, [search]);

  return (
    <form className='flex items-center sm:mx-1 lg:mx-0 mx-1' onSubmit={handleSearchBar}>
      <label htmlFor='simple-search' className='sr-only'>
        Search
      </label>
      <div className='relative w-full'>
      <div className='flex items-center overflow-hidden'>
        <input
          ref={searchInputRef}
          type='text'
          id='simple-search'
          className="block w-full rounded-l-md border border-gray-300 bg-gray-50 px-4 text-sm text-gray-900 focus:border-sky-500 focus:ring-sky-500"
          placeholder='Search University Name'
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
        <button
          className='px-4 py-2 bg-sky-200 border rounded-r border-l-0 border-sky-300 text-sky-600 focus:border-sky-500 focus:ring-sky-500'
          //onClick={handleSearchBar}
          disabled={!isEnabled}
          type='submit'
        >
          <FiSearch className='h-6 w-6' />
        </button>
      </div>
    </div>
    </form>
  );
}

export default SearchBar;
