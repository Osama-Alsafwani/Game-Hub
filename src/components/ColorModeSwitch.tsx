import { useColorMode } from "./ui/color-mode";
import { HStack, Icon, Switch } from "@chakra-ui/react";
import { FaMoon, FaSun } from "react-icons/fa";
const ColorModeSwitch = () => {
  const { toggleColorMode } = useColorMode();

  return (
    <HStack>
      <Switch.Root onCheckedChange={toggleColorMode} colorPalette="whiteAlpha">
        <Switch.HiddenInput />
        <Switch.Control>
          <Switch.Thumb />
          <Switch.Indicator fallback={<Icon as={FaSun} color="yellow.400" />}>
            <Icon as={FaMoon} color="gray" />
          </Switch.Indicator>
        </Switch.Control>
        <Switch.Label whiteSpace="nowrap">Dark Mode</Switch.Label>
      </Switch.Root>
    </HStack>
  );
};

export default ColorModeSwitch;
