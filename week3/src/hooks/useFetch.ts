import { useState, useEffect } from "react";

const delayTime = 2 * 1000 * 60; // 2 minutes

const useFetch = (url: string) => {
  const localStorageData = localStorage.getItem("data");

  const cachedData = JSON.parse(localStorageData);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      if (
        cachedData &&
        cachedData.url === url &&
        cachedData.expirationTime > Date.now()
      ) {
        setData(cachedData.data);
        setLoading(false);
        return;
      } else {
        const response = await fetch(url);
        const data = await response.json();
        setData(data);
        const currentData = {
          data: data,
          url: url,
          expirationTime: Date.now() + delayTime,
        };
        localStorage.setItem("data", JSON.stringify(currentData));
      }
    } catch (error) {
      setError(error?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, loading, error };
};
export default useFetch;
