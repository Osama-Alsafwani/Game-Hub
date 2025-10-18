import { GameQuery } from "@/App";
import useGernes from "@/hooks/useGernes";
import usePlatforms from "@/hooks/usePlatforms";
import { Heading } from "@chakra-ui/react";

interface Props {
  gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: Props) => {
  const { data: genres } = useGernes();
  const genre = genres?.results.find((g) => g.id === gameQuery.genreId);

  const { data: platforms } = usePlatforms();
  const platform = platforms?.results.find(
    (p) => p.id === gameQuery.platformId
  );

  const heading = `${platform?.name || ""}
   ${genre?.name || ""} Games`;

  return (
    <Heading
      as="h1"
      marginY={6}
      fontSize={{ base: "2xl", md: "5xl" }}
      wordBreak="break-word"
      whiteSpace="normal"
      textAlign="left"
    >
      {heading}
    </Heading>
  );
};

export default GameHeading;
