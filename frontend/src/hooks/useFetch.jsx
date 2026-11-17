import { useEffect, useState } from 'react';

export default function useFetch(fetchFunction){
  const [isLoading, setIsLoading] = useState(true);
  const [data , setData] = useState(null);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError(null);
    async function fetchData() {
      try {
        const data = await fetchFunction();
        if (active) setData(data);
      } catch(err) {
        if (active) setError(err);
      } finally {
        if (active) setIsLoading(false);
      }
    }
    fetchData();
    return () => { active = false; };
  }, [fetchFunction]);
  
  return { data , isLoading, error };
}
