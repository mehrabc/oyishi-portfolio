
import "./globals.css";
import NavBar from "./components/NavBar";
import { Work_Sans } from "next/font/google";

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-work-sans',
  // You can specify weights and styles:
  weight: ['400', '500', '600', '700'],
})

export const metadata = {
  title: "Anika's Portfolio",
  description: "This is Anika Alam Oyishi’s portfolio website. She is a professional UI/UX designer showcasing her work, skills, and creative journey.",
  icons: {
    icon: "/favico.ico",
  },
  metadataBase: new URL("https://anikadoesux.vercel.app"),
  openGraph: {
    title: "Anika's Portfolio",
    description: "Professional UI/UX designer portfolio by Anika Alam Oyishi.",
    url: "https://anikadoesux.vercel.app/",
    siteName: "Anika's Portfolio",
    images: [
      {
        url: "/opengraph.JPG",
        width: 1200,
        height: 630,
        alt: "Anika Alam Oyishi Portfolio Preview",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${workSans.variable} bg-[#121212] scroll-smooth`}>

      <body
        className={`workSans antialiased scroll-smooth iphone:mx-9 lg:mx-20 mx-3 `}
      >
        <NavBar />

        {children}

      </body>
    </html>
  );
}
