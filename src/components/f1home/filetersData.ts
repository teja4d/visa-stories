import { FilterProps } from "@/lib/InterviewsdataTypes";

import { InterviewsListProps } from "@/pages/f1visa";


export async function getFilterByConsulateValues(): Promise<FilterProps[]> {
  const res = await fetch("/api/filtersConsulateCount");
  const data: FilterProps[] = await res.json();
  return data;
}

export async function getFilterByOutComeValues(): Promise<FilterProps[]> {
  //return output as{ labe:"Approved",vale:"Rejected",checked:false,id:1}
  const res = await fetch("/api/filtersOutComeCount");
  const data: FilterProps[] = await res.json();
  return data;
}

export async function getFilterByYearValues(): Promise<FilterProps[]> {
  const res = await fetch("/api/filtersYearCount");
  const data: FilterProps[] = await res.json();
  return data;
}

export function FilterByConsulates(data: InterviewsListProps[] | undefined, filterKeys: FilterProps[]): InterviewsListProps[] | undefined {
  if (filterKeys.filter(x => x.checked).length === 0) {
    return data;
  }
  return data?.
    filter((item) => {
      return filterKeys.filter(x => x.checked).some((key) => {
        return item.interview_details.interview_city === key.value;
      })
    }
    )
}

export function FilterByVisaOutCome(data: InterviewsListProps[] | undefined, filterKeys: FilterProps[]): InterviewsListProps[] | undefined {
  if (filterKeys.filter(x => x.checked).length === 0) {
    return data;
  }
  return data?.
    filter((item) => {
      return filterKeys.filter(x => x.checked).some((key) => {
        return item.interview_details.interview_outcome === key.value;
      })
    }
    )
}

export function FilterByVisaInterviewYear(data: InterviewsListProps[] | undefined, filterKeys: FilterProps[]): InterviewsListProps[] | undefined {
  if (filterKeys.filter(x => x.checked).length === 0) {
    return data;
  }
  return data?.
    filter((item) => {
      return filterKeys.filter(x => x.checked).some((key) => {
        return new Date(item.interview_details.interview_date).getFullYear().toString() === key.value;
      })
    }
    )

}


