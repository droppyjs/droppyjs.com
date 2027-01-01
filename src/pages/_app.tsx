import type { AppProps } from "next/app";
import Head from "next/head";
import { ChakraProvider } from "@chakra-ui/react";
import { generateDefaultSeo } from "next-seo/pages";
import { ThemeProvider } from "next-themes";

import "../styles/globals.css";
import { system } from "../modules/theme/theme";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider value={system}>
      {/* storageKey is the one Chakra v1 used, so visitors keep their saved mode */}
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        storageKey="chakra-ui-color-mode"
        disableTransitionOnChange
      >
        <Head>
          <link rel="icon" type="image/png" href="/images/droppy.png" />
          {generateDefaultSeo({
            description:
              "droppy is a self-hosted file storage server with a web interface and capabilities to edit files and view media directly in the browser. It is particularly well-suited to be run on low-end hardware like the Raspberry Pi.",
            openGraph: {
              type: "website",
              site_name: "droppy",
            },
            twitter: {
              handle: "@droppyjs",
              site: "@droppyjs",
              cardType: "summary_large_image",
            },
          })}
        </Head>

        <Component {...pageProps} />
      </ThemeProvider>
    </ChakraProvider>
  );
}

export default MyApp;
