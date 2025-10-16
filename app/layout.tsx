import type { Metadata } from "next";
import "../styles/globals.css";
import { ThemeProvider } from "./providers/ThemeProvider";
import { Toaster } from "sonner";
import Header from "./Header";

export const metadata: Metadata = {
  title: "Memora",
  description: "The smart notes and study app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen w-full flex-col">
            <Header />
            <main className="flex flex-1 flex-col px-4 pt-4 xl:px-8">
              {children}
            </main>
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
