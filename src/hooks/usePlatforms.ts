import { useQuery } from "@tanstack/react-query";
import platform from "../data/platforms";
import APIClint from "@/Services/api-client";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

const apiClient = new APIClint<Platform>("/platforms/lists/parents");

const usePlatforms = () =>
  useQuery({
    queryKey: ["platform"],
    queryFn: apiClient.getAll,
    staleTime: 24 * 60 * 60 * 1000, //24h
    initialData: { count: platform.length, results: platform },
  });

export default usePlatforms;
