import {
  Box,
  Container,
  Text,
  GridItem,
  Heading,
  VStack,
  Grid,
  Button,
} from "@chakra-ui/react";
import type { NextPage } from "next";
import Head from "next/head";
import { generateNextSeo } from "next-seo/pages";
import Image from "next/image";

import Header from "../common/Header/Header";
import Highlight from "../common/Highlight/Highlight";

import goingUp from '../../public/illustrations/undraw_going_up_re_86kg.svg';

const Home: NextPage = () => {
  return (
    <>
      <Head>{generateNextSeo({ title: "droppy - droppyjs.com" })}</Head>

      <Header />

      <VStack paddingTop={5}>
        <Container maxW="1280px" px={4}>
          <Grid
            templateColumns={{ base: "minmax(0, 1fr)", md: "repeat(2, 1fr)" }}
            gap={{ base: 10, md: 6 }}
            paddingBottom={{ base: 10, md: 0 }}
            width="100%"
          >
            <GridItem>
              <Heading
                as="h2"
                paddingTop={{ base: 8, md: "100px" }}
                paddingBottom={{ base: 3, md: 0 }}
                fontSize={{ base: "3xl", md: "4xl" }}
                fontWeight="bold"
                lineHeight={{ base: 1.33, md: 1.2 }}
              >
                This is <Highlight>droppy</Highlight>
              </Heading>
              <Text fontSize="lg">
                an open-source self-hosted file storage server with a web
                interface and capabilities to edit files and view media directly
                in the browser. It is particularly well-suited to be run on
                low-end hardware like the Raspberry Pi.
              </Text>
              <br />
              <Button asChild>
                <a href="https://github.com/droppyjs/droppy">View on GitHub</a>
              </Button>
            </GridItem>
            <GridItem>
              <Box maxW={{ base: "400px", md: "none" }} marginX="auto">
                <Image src={goingUp} alt="a" loading="eager" />
              </Box>
            </GridItem>
          </Grid>
        </Container>
      </VStack>
    </>
  );
};

export default Home;
