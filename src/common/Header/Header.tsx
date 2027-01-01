import Image from "next/image";
import { Box, Button, Flex, Icon, Separator, Stack } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa";
import { SiGithub, SiX } from "react-icons/si";

import { HeaderProps } from "./Header.types";

import logo from "../../../public/images/logo.svg";

const Header = ({}: HeaderProps) => {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <Box bg={{ _light: "gray.100", _dark: "gray.900" }} px={4}>
      <Flex h={16} alignItems="center" justifyContent="space-between">
        <Box paddingTop="4px" paddingLeft={{ base: 0, md: "10px" }} flexShrink={0}>
          <Image
            src={logo}
            alt="droppyjs logo"
            height={40}
            width={120}
          />
        </Box>

        <Flex alignItems="center">
          <Stack direction="row" gap={{ base: 2, md: 7 }}>
            <Stack direction="row" gap={1}>
              <Button asChild variant="subtle" px={{ base: 3, md: 4 }}>
                <a href="https://x.com/droppyjs" aria-label="X">
                  <Icon
                    as={SiX}
                    boxSize="1em"
                    color={{ _light: "#000000", _dark: "white" }}
                  />
                </a>
              </Button>
              <Button asChild variant="subtle" px={{ base: 3, md: 4 }}>
                <a href="https://github.com/droppyjs/droppy" aria-label="GitHub">
                  <Icon
                    as={SiGithub}
                    boxSize="1em"
                    color={{ _light: "#000000", _dark: "white" }}
                  />
                </a>
              </Button>
            </Stack>
            <Separator
              orientation="vertical"
              height="40px"
              borderColor={{ _light: "gray.300", _dark: "gray.600" }}
            />
            <Button
              variant="subtle"
              px={{ base: 3, md: 4 }}
              onClick={toggleTheme}
              aria-label="Toggle colour mode"
            >
              {/* Both icons render; CSS picks one, so SSR and client markup match */}
              <Icon
                as={FaMoon}
                boxSize="1em"
                display={{ _light: "block", _dark: "none" }}
              />
              <Icon
                as={FaSun}
                boxSize="1em"
                display={{ _light: "none", _dark: "block" }}
              />
            </Button>
          </Stack>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Header;
