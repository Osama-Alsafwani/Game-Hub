import useGernas from "@/hooks/useGernes";
import React from "react";

const GenreList = () => {
  const { genres } = useGernas();

  return (
    <ul>
      {genres.map((genre) => (
        <li key={genre.id}>{genre.name}</li>
      ))}
    </ul>
  );
};

export default GenreList;
