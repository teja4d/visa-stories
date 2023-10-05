import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import {AiOutlineMinus,AiOutlinePlus} from 'react-icons/ai'

import { FilterProps } from '@/lib/InterviewsdataTypes';

// Define props interface
interface FilterSectionProps {
  title: string;
  filters: FilterProps[];
  name: string;
  checkedFilters:(filters:FilterProps[]|undefined) => void
}

function FilterSection({ title, filters, checkedFilters }: FilterSectionProps) {
  // Define state for open/closed section
  const [isOpen, setIsOpen] = useState(true);
  const [filterData, setFiltersData] = useState<FilterProps[]>(filters);
  const router = useRouter();

  const toggleSection = () => {
    setIsOpen(!isOpen);
  };

  //set checked from router query url for consulate,year,outcome
  useEffect(()=>{
    if (router.query.consulate) {
      const consulate = router.query.consulate as string;
      //split by ,
      const consulates = consulate.split(',');
      setFiltersData(prevData => {
        return prevData.map((filter) => {
          if (consulates.includes(filter.value)) {
            return { ...filter, checked: true };
          }
          return filter;
        });
      });
    }
  },[router.query.consulate]);

  useEffect(()=>{
    if (router.query.year) {
      const year = router.query.year as string;
      //split by ,
      const years = year.split(',');
      setFiltersData(prevData => {
        return prevData.map((filter) => {
          if (years.includes(filter.value)) {
            return { ...filter, checked: true };
          }
          return filter;
        });
      });
    }
  },[router.query.year]);

  //if none of them present reset to false

  useEffect(()=>{
    if(!router.query.consulate && !router.query.year && !router.query.outcome){
      setFiltersData(prevData => {
        return prevData.map((filter) => {
          return { ...filter, checked: false };
        });
      });
    }
  },[router.query.consulate, router.query.outcome, router.query.year])

  useEffect(()=>{
    if (router.query.outcome) {
      const outcome = router.query.outcome as string;
      //split by ,
      const outcomes = outcome.split(',');
      setFiltersData(prevData =>{
        return prevData.map((filter) => {
          if (outcomes.includes(filter.value)) {
            return { ...filter, checked: true };
          }
          return filter;
        });
      });
    }
  },[router.query.outcome]);

  //set checked from router query url for job
  useEffect(()=>{
    if (router.query.job) {
      const job = router.query.job as string;
      setFiltersData(prevData =>{
        return prevData.map((filter) => {
          if (job.includes(filter.value)) {
            return { ...filter, checked: true };
          }
          return filter;
        });
      });
    }
  }
  ,[router.query.job]);

const handleChecked = (id: number) => {
    const newFilters = filterData.map((filter) => {
      if (filter.id === id) {
        return { ...filter, checked: !filter.checked };
      }
      return filter;
    });
    setFiltersData(newFilters);
    checkedFilters(newFilters.filter(x => x.checked).length > 0 ? newFilters.filter(x => x.checked) : undefined);
  };

  return (
    <div className='px-0 lg:px-4 sm:px-0 py-2'>
      {/* Section title and expand/collapse button */}
      <h3 className='flow-root'>
        <button
          type='button'
          className='flex w-full whitespace-nowrap items-center justify-between py-1 text-sm text-blue-400 hover:text-white-500'
          aria-controls='filter-section-0'
          aria-expanded={isOpen}
          onClick={toggleSection}
        >
          <span className='font-medium text-sky-600'>{title}</span>
          <span className='ml-6 flex items-center'>
            {/* Expand icon, show when section is closed */}
            <AiOutlinePlus className={`w-5 h-5 ${isOpen ? 'hidden' : 'block'}`} />
            <AiOutlineMinus className={`w-5 h-5  ${isOpen ? 'block' : 'hidden'}`} />
          </span>
        </button>
      </h3>
      {/* Filter section, show/hide based on section state */}
      <div
        className={`pt-2 ${isOpen ? 'block' : 'hidden'}`}
        id='filter-section-0'
      >
        <div className='space-y-1 lg:space-y-4 flex lg:block wrap sm:flex flex-wrap'>
          {/* Display filter checkboxes */}
          {filterData.map((filter) => (
            <div className='flex items-center basis-1/2 p-0.5' key={filter.value}>
              <input
                key={filter.id}
                name={title.toLowerCase()}
                value={filter.value}
                type='checkbox'
                className='ocus:ring-0 or h-4 w-4 rounded-sm  text-sky-500 border-sky-500 focus:ring-0 focus:ring-sky-500'
                checked={filter.checked}
                onChange={() => handleChecked(filter.id)}
              />
              <label
                htmlFor={`filter-color-${filter.value}`}
                className='ml-3 text-sm text-gray-600'
              >
                {filter.label}&nbsp;{filter.count > 0 ? <small className='text-gray-400'>({filter.count})</small> : null}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterSection;
