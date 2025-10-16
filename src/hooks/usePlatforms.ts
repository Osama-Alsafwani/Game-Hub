import { useQuery } from "@tanstack/react-query";
import platform from "../data/platforms";
import apiClient from "@/Services/api-client";
import { FetchResponse } from "./useData";
import { Platform } from "./useGames";

// const usePlatforms = () => ({ data: platform, error: "" });

const usePlatforms = () =>
  useQuery({
    queryKey: ["platform"],
    queryFn: () =>
      apiClient
        .get<FetchResponse<Platform>>("/platforms/lists/parents")
        .then((res) => res.data),
    staleTime: 24 * 60 * 60 * 1000, //24h
    initialData: { count: platform.length, results: platform },
  });

export default usePlatforms;
