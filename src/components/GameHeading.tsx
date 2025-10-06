import { GameQuery } from "@/App";
import { Heading } from "@chakra-ui/react";

interface Props {
  gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: Props) => {
  const heading = `${gameQuery.platform?.name || ""}
   ${gameQuery.genre?.name || ""} Games`;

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
