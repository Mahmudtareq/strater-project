import type { Metadata } from "next";
import { Comfortaa, Cormorant, Covered_By_Your_Grace } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import CustomToaster from "@/components/custom/custom-toaster";

// Load fonts with unique variable names
const comfortaa = Comfortaa({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-comfortaa",
});

const cormorant = Cormorant({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-cormorant",
});

const Your_Grace = Covered_By_Your_Grace({
  weight: ["400"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-your-grace",
});

export const metadata: Metadata = {
  title: "Cake Storys",
  description: "Cake Storys",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${comfortaa.className} ${comfortaa.variable} ${cormorant.variable} ${Your_Grace.variable} bg-[#FFFFFF] dark:bg-[#1D1C1C] dark:text-[#E8E8E8]   text-[#000]`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}

          {/* ✅ Add the global toaster here */}
          <CustomToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
