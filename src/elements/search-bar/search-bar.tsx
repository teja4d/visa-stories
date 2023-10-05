import { FormEvent, useState } from 'react';
import { FiSearch } from 'react-icons/fi';

interface Props {
  handleSearch: (searchText: string) => void;
  handleSearchMobileClick?: () => void;
}

function SearchBar({ handleSearch}: Props) {
  const [search, setSearch] = useState<string>('');

  const handleSearchbar = (e:FormEvent) =>{
    e.preventDefault();
    handleSearch(search);
  }

  return (
    <form className='flex items-center sm:mx-1 lg:mx-0 mx-1' onSubmit={handleSearchbar}>
      <label htmlFor='simple-search' className='sr-only'>
        Search
      </label>
      <div className='relative w-full'>
      <div className='flex items-center overflow-hidden'>
        <input
          type='text'
          className="block w-full rounded-l border border-gray-300 bg-gray-50 px-4 text-gray-900 focus:border-sky-500 focus:ring-sky-500"
          placeholder='Search University Name'
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
        <button
          disabled={!(search.length > 2)}
          className='hover:bg-primary-400 hover:text-white px-4 py-2 disabled:bg-sky-100 disabled:text-sky-300 bg-sky-200 border rounded-r border-l-0 border-sky-300 text-sky-600 focus:border-sky-500 focus:ring-sky-500'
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
