import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import NavBar from "./components/Header/NavBar";
import { FavoritesProvider } from "./contexts/FavoritesContext";
import ThemeProvider from "./contexts/ThemeProvider";
import DarkModeButton from "./components/Buttons/DarkModeButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const scienceGothic = localFont({
  src: [
    {
      path: "../public/fonts/ScienceGothic.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/ScienceGothic.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-science-gothic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Netfreaks",
  description: "The Netflix clone noone wanted",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background dark:bg-foreground">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${scienceGothic.variable}  antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <FavoritesProvider>
            <NavBar />
            <DarkModeButton />
            {children}
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
