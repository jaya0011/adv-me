import type { Metadata, Viewport } from "next";
import { Caveat, Mr_Dafoe, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], style: ["normal", "italic"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });

const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });

const dafoe = Mr_Dafoe({ variable: "--font-dafoe", subsets: ["latin"], weight: "400" });

const title = "Jaya Arora · Full-Stack Developer";
const description =
  "Jaya Arora is a full-stack and freelance developer from Amritsar who builds web apps, mobile apps, ecommerce stores and WordPress solutions.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Jaya Arora", "Full-Stack Developer", "Freelance Developer", "Next.js", "React Native", "WordPress", "Amritsar"],
  authors: [{ name: "Jaya Arora" }],
  // share previews need full URLs; the image itself is app/opengraph-image.jpg
  metadataBase: new URL("https://www.heyjaya.dev"),
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", url: "/", siteName: "Jaya Arora", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ede6da",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.variable} ${playfair.variable} ${caveat.variable} ${dafoe.variable} antialiased`}>
      {/* Browser extensions (ColorZilla, Grammarly…) add attributes to body before hydration. */}
      <body className="min-h-screen font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
