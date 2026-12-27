import type { Metadata } from "next";
import { Figtree, IBM_Plex_Mono, Sora } from "next/font/google";
import { AppPreferencesProvider } from "@/components/providers/AppPreferencesProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const figtree = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Alex Fioquetti — Product Designer | Discovery, UX/UI y Sistemas de Diseño",
  description:
    "Portafolio de Alex Gabriel Fioquetti, Diseñador Industrial y Product Designer UX/UI. Casos de estudio en producción, discovery y sistemas de diseño.",
};

const preferencesBootstrapScript = `
(function () {
  try {
    document.documentElement.dataset.theme = "light";
    var locale = window.localStorage.getItem("af-portfolio-locale");
    if (locale === "en" || locale === "es") {
      document.documentElement.lang = locale;
    } else {
      document.documentElement.lang = "es";
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-theme="light"
      suppressHydrationWarning
      className={`${sora.variable} ${figtree.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesBootstrapScript }} />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <AppPreferencesProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </AppPreferencesProvider>
      </body>
    </html>
  );
}
