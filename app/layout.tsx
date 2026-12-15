import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./ThemeProvider";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Browser Extension Manager | Next.js & Tailwind CSS UI",
  description:
    "Responsive Browser Extension Manager dashboard built with Next.js, TypeScript, and Tailwind CSS, featuring URL-driven status filtering and hydration-safe dark and light mode theming.",
  keywords: [
    "Browser Extension Manager",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Frontend Development",
    "Dark Mode UI",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${notoSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
