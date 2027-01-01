import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    // next-themes sets the class on <html> before hydration
    <Html lang="en" suppressHydrationWarning>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
