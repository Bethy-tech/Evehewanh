import type { Metadata, Viewport } from "next";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/navigation/Navbar";
import { WeatherDisguiseGate } from "@/components/safety/WeatherDisguiseGate";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eve.example"),
  title: {
    default: "EVE (ሄዋን) — Ethiopia support",
    template: "%s | EVE (ሄዋን)",
  },
  description:
    "A privacy-conscious, AI-assisted support navigation prototype designed for women and girls in Ethiopia. Explore trusted support options without being forced to explain, disclose, or report.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <AppProvider>
          <WeatherDisguiseGate>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-plum focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
            >
              Skip to main content
            </a>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
            </div>
          </WeatherDisguiseGate>
        </AppProvider>
      </body>
    </html>
  );
}
