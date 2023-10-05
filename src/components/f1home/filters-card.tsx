import { useRouter } from "next/router";
import { FormEvent, useEffect, useState } from "react";

import { FilterProps } from "@/lib/InterviewsdataTypes";

import Button from "@/components/buttons/Button";
import FilterSection from "@/components/f1home/filter-section";

interface FilterCardProps {
  consulateFilters: FilterProps[];
  visaOutComeFilters: FilterProps[];
  yearFilters: FilterProps[];
  jobFilters:FilterProps[];
  handleFilters:()=>void;
}

export const FiltersCard = ({
  consulateFilters,
  visaOutComeFilters,
  yearFilters,
  jobFilters,
  handleFilters
}: FilterCardProps) => {

const [consulateFilterChecked,setConsulateFilterChecked] = useState<FilterProps[]>();
const [visaOutComeFilterChecked,setVisaOutComeFilterChecked] = useState<FilterProps[]>();
const [yearFilterChecked,setYearFilterChecked] = useState<FilterProps[]>();
const [jobFilterChecked,setJobFilterChecked] = useState<FilterProps[]>();
const [isApplyDisabled,setIsApplyDisabled] = useState<boolean>(true);
const router = useRouter();

useEffect(()=>{
  if(consulateFilterChecked || visaOutComeFilterChecked || yearFilterChecked||jobFilterChecked){
    setIsApplyDisabled(false);
  }else{
    setIsApplyDisabled(true);
  }
},[consulateFilterChecked, jobFilterChecked, visaOutComeFilterChecked, yearFilterChecked]);

const handleConsulateFilter = (filters:FilterProps[]|undefined) =>{
  setConsulateFilterChecked(filters);
}
const handleVisaOutComeFilter = (filters:FilterProps[]|undefined) =>{
  setVisaOutComeFilterChecked(filters);
}
const handleYearFilter = (filters:FilterProps[]|undefined) =>{
  setYearFilterChecked(filters);
}
const handleJobFilter = (filters:FilterProps[]|undefined) =>{
  setJobFilterChecked(filters);
}

const handleApplyFilters = (e:FormEvent) =>{
  e.preventDefault();
  if(!consulateFilterChecked && !jobFilterChecked
     &&!visaOutComeFilterChecked && !yearFilterChecked){
    return;
  }
  //update the query using router
  router.push({
    pathname:router.pathname,
    query:{
      consulate:consulateFilterChecked ? consulateFilterChecked.map((filter)=>filter.value).join(",") : "All",
      outcome:visaOutComeFilterChecked ? visaOutComeFilterChecked.map((filter)=>filter.value).join(",") : "All",
      year:yearFilterChecked ? yearFilterChecked.map((filter)=>filter.value).join(",") : "All",
      job:jobFilterChecked ? jobFilterChecked.map((filter)=>filter.value).join(",") : "All",
    }
  },
  undefined,
  {shallow:true}
  );
  window.scrollTo(0,0);
  handleFilters();
}
//"We're currently collecting visa experiences from students like you. Share your F1 visa interview experience soon and help others in their journey. Explore existing experiences for valuable insights. Stay tuned for updates on the submission feature. Thank you for your support!"
  return (
    <form  className='sticky bottom-4 flex flex-col justify-center rounded border-0 lg:border lg:border-gray-300 sm:border-0 lg:bg-white sm:bg-gray-100 p-2 lg:px-3 lg:block ' onSubmit={handleApplyFilters}>
      <FilterSection
        checkedFilters={handleConsulateFilter}
        title='Consulute'
        filters={consulateFilters}
        name='consulates'
        key='consulates'
      />
      <FilterSection
        checkedFilters={handleVisaOutComeFilter}
        title='Visa outcome'
        filters={visaOutComeFilters}
        name='outcome'
        key='outcome'
      />
      <FilterSection
        checkedFilters={handleYearFilter}
        title='Interview year'
        filters={yearFilters}
        name='year'
        key='year'
      />
      <FilterSection
        checkedFilters={handleJobFilter}
        title='Job experience'
        filters={jobFilters}
        name='job'
        key='job'
      />
      <Button className="text-center my-2 sm:p-2 lg:p-0.5 inline-block w-full" type="submit" disabled={isApplyDisabled} > Apply Filters</Button>
    </form>
  );
};