import useGernes from "./useGernes";

const useGenre = (id?: number) => {
  const { data: genres } = useGernes();
  return genres?.results.find((g) => g.id === id);
};

export default useGenre;
