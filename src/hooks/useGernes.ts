import APIClint from "@/Services/api-client";
import ms from "ms";
import { useQuery } from "@tanstack/react-query";
import genres from "../data/genres";
import { Genre } from "@/entities/Genre";

const apiClient = new APIClint<Genre>("/genres");

const useGernes = () =>
  useQuery({
    queryKey: ["genres"],
    queryFn: apiClient.getAll,
    staleTime: ms("24h"), //24h
    initialData: genres,
  });

export default useGernes;
