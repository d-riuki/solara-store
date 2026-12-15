import { useState, useEffect } from "react";
import { request } from "../api";

function useStoreInfo() {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    request("/store_info", {
  signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch store information");
        }

        return response.json();
      })
      .then((data) => {
        setStore(data[0]);
        setLoading(false);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setError(error.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return { store, loading, error };
}

export default useStoreInfo;