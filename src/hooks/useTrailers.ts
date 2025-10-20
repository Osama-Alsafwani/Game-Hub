import { Trailer } from "@/entities/Trailer";
import APIClint from "@/Services/api-client";
import { useQuery } from "@tanstack/react-query";

const useTrailers = (gameId: number) => {
  const apiClint = new APIClint<Trailer>(`/games/${gameId}/movies`);

  return useQuery({
    queryKey: ["trailers", gameId],
    queryFn: apiClint.getAll,
  });
};
export default useTrailers;
