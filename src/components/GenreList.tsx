import useGernes from "@/hooks/useGernes";

const GenreList = () => {
  const { data } = useGernes();

  return (
    <ul>
      {data.map((genre) => (
        <li key={genre.id}>{genre.name}</li>
      ))}
    </ul>
  );
};

export default GenreList;
