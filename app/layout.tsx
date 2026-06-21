import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk } from "next/font/google";
import { cn } from "@/lib/utils";
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-sans' });
import { TooltipProvider } from "@/components/ui/tooltip"
export const metadata: Metadata = {
  title: "Henceforth task managmnet",
  description: "Manage your taly taks",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" className={cn("font-sans", spaceGrotesk.variable)}
    >
      <body className="lisht">
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
