import useGernes, { Genre } from "@/hooks/useGernes";
import getCroppedImageUrl from "@/Services/image-url";
import { Button, HStack, Image, Link, List, Spinner } from "@chakra-ui/react";

interface Props {
  onSelectGerne: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ onSelectGerne, selectedGenre }: Props) => {
  const { data, isLoding, error } = useGernes();

  if (error) return null;
  if (isLoding) return <Spinner />;

  return (
    <List.Root listStyle="none">
      {data.map((genre) => (
        <List.Item key={genre.id} paddingY="5px">
          <HStack>
            <Image
              boxSize="32px"
              borderRadius={8}
              src={getCroppedImageUrl(genre.image_background)}
            />
            <Button
              fontSize="lg"
              asChild
              variant="ghost"
              listStyle="none"
              textAlign="left"
              outline="none"
              padding={0}
            >
              <Link
                href="#"
                onClick={() => onSelectGerne(genre)}
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
              >
                {genre.name}
              </Link>
            </Button>
          </HStack>
        </List.Item>
      ))}
    </List.Root>
  );
};

export default GenreList;
