import { Box, Flex, Grid, GridItem } from "@chakra-ui/react";
import GameGrid from "./components/GameGrid";
import GameHeading from "./components/GameHeading";
import GenreList from "./components/GenreList";
import Navbar from "./components/Navbar";
import PlatformSelecter from "./components/PlatformSelecter";
import SortSelector from "./components/SortSelector";
import "./index.css";

function App() {
  return (
    <>
      <Grid
        templateAreas={{
          base: `"nav" "main"`,
          lg: `"nav nav" "aside main"`,
        }}
        templateColumns={{
          base: "1fr",
          lg: "200px 1fr",
        }}
      >
        <GridItem area={"nav"}>
          <Navbar />
        </GridItem>
        <GridItem hideBelow="lg" area={"aside"} paddingX={5}>
          <GenreList />
        </GridItem>
        <GridItem area={"main"}>
          <Box paddingLeft={2}>
            <GameHeading />
            <Flex spaceX={5} marginBottom={5}>
              <PlatformSelecter />
              <SortSelector />
            </Flex>
          </Box>
          <GameGrid />
        </GridItem>
      </Grid>
    </>
  );
}

export default App;
