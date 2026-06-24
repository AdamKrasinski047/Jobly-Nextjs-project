import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-ignore: side-effect CSS import may require ambient type declarations
import "./globals.css";
import { cn } from "@/lib/utils";
import Providers from "./providers";
const inter = Inter({ subsets: ["latin"] });
import {ClerkProvider} from '@clerk/nextjs'
export const metadata: Metadata = {
  title: "Jobify Dev",
  description: "Job application tracking system for job hunters",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<ClerkProvider>
      <html lang="pl" suppressHydrationWarning>
      <body className={cn(inter.className, "antialiased")}>
        <Providers>{children}</Providers>
      </body>
    </html>
</ClerkProvider>
  );
}