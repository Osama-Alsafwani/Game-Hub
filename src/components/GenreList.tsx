import useGernes, { Genre } from "@/hooks/useGernes";
import getCroppedImageUrl from "@/Services/image-url";
import {
  Button,
  Heading,
  HStack,
  Image,
  List,
  Spinner,
} from "@chakra-ui/react";

interface Props {
  onSelectGerne: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ onSelectGerne, selectedGenre }: Props) => {
  const { data, isLoading, error } = useGernes();

  if (error) return null;
  if (isLoading) return <Spinner />;

  return (
    <>
      <Heading fontSize="2xl" marginBottom={3} fontWeight="bold">
        Genres
      </Heading>
      <List.Root listStyle="none">
        {data?.results.map((genre) => (
          <List.Item key={genre.id} paddingY="5px">
            <HStack>
              <Image
                boxSize="32px"
                objectFit="cover"
                borderRadius={8}
                src={getCroppedImageUrl(genre.image_background)}
              />
              <Button
                fontSize="lg"
                variant="ghost"
                listStyle="none"
                textAlign="left"
                whiteSpace="normal"
                width="full"
                justifyContent="flex-start"
                outline="none"
                padding={0}
                onClick={() => onSelectGerne(genre)}
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
              >
                {genre.name}
              </Button>
            </HStack>
          </List.Item>
        ))}
      </List.Root>
    </>
  );
};

export default GenreList;
