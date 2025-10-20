import { ScreenShot } from "@/entities/ScreenShot";
import APIClint from "@/Services/api-client";
import { useQuery } from "@tanstack/react-query";

const useScreenShots = (gmaeId: number) => {
  const apiClint = new APIClint<ScreenShot>(`/games/${gmaeId}/screenshots`);

  return useQuery({
    queryKey: ["screenshots", gmaeId],
    queryFn: apiClint.getAll,
  });
};

export default useScreenShots;
