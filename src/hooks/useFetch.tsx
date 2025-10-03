import { useState, useEffect } from "react";

export type DataProps = {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
};

export type PaginationProps = {
  total: number;
  limit: number;
  offset: number;
  total_pages: number;
  current_page: number;
};

const useFetch = (link: string) => {
  const [data, setData] = useState<DataProps[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [pagination, setPagination] = useState({} as PaginationProps);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const res = await fetch(link);
        const data = await res.json();
        setData(data.data);
        setPagination(data.pagination);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [link]);
  return { data, pagination, isLoading, error };
};

export default useFetch;
