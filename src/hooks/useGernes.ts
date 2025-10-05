import apiClient from "@/Services/api-client";
import { CanceledError } from "axios";
import { useEffect, useState } from "react";

interface Genre {
  id: number;
  name: string;
}

interface FetchGernesResponse {
  count: number;
  results: Genre[];
}

const useGernas = () => {
  const [genres, setGernes] = useState<Genre[]>([]);
  const [error, setError] = useState("");
  const [isLoding, setLoding] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    setLoding(true);

    apiClient
      .get<FetchGernesResponse>("/genres", { signal: controller.signal })
      .then((res) => {
        setGernes(res.data.results);
        setLoding(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setLoding(false);
      });

    return () => controller.abort();
  }, []);

  return { genres, error, isLoding };
};

export default useGernas;
