import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nilsa-nonprophetical-subdistinctively.ngrok-free.dev",
  ),
  title: "Tribhuwan Art Studios — Art shaped by hand, made to last",
  description:
    "Discover handcrafted metal sculpture, terracotta reliefs and bespoke art from Tribhuwan Art Studios in Mughalsarai, Uttar Pradesh.",
  openGraph: {
    title: "Tribhuwan Art Studios",
    description: "Handcrafted sculpture and art installations from Uttar Pradesh, India.",
    images: ["/images/shiva-sculpture.jpeg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tribhuwan Art Studios",
    description: "Handcrafted sculpture and art installations from Uttar Pradesh, India.",
    images: ["/images/shiva-sculpture.jpeg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Script id="scroll-to-top-on-refresh" strategy="beforeInteractive">
          {`var navigation = performance.getEntriesByType("navigation")[0]; if (navigation && navigation.type === "reload") { history.scrollRestoration = "manual"; window.scrollTo(0, 0); }`}
        </Script>
        {children}
      </body>
    </html>
  );
}
