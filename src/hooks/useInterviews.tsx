import { SWRConfiguration } from "swr";
import useSWR from "swr"

import { fetcher } from "@/lib/fetcher";

export function useInterviewData<T>(key: string, config?: SWRConfiguration<T| undefined>) {
  return useSWR(key, fetcher, { ...config });
}