import APIClint from "@/Services/api-client";
import { useQuery } from "@tanstack/react-query";
import platform from "../data/platforms";
import ms from "ms";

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
    staleTime: ms("24h"), //24h
    initialData: platform,
  });

export default usePlatforms;
