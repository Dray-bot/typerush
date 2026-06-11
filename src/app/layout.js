import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "TypeRush",
  description: "Speed under pressure",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#f8fafc] text-[#0a0a0a] overflow-x-hidden`}>

        {/* Soft premium lighting */}
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,#dbeafe,transparent_55%)] pointer-events-none" />
        <div className="fixed inset-0 bg-[linear-gradient(to_bottom,#ffffff,#f1f5f9)] pointer-events-none" />

        {/* subtle noise */}
        <div className="fixed inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

        <main className="relative min-h-screen">
          {children}
        </main>

      </body>
    </html>
  );
}