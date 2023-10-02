import { LRUCache } from "lru-cache";

const cache = new LRUCache({
  max: 400, // max number of items in the cache
  ttl: 60 * 60, // max age (in seconds) of an item in the cache
});

export const fetcher = async (url: string) => {
  const cachedData = cache.get(url);
  if (cachedData) {
    return cachedData;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }
  const data = await response.json();
  cache.set(url, data);
  return data;
};

