import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import "./layout.css";

// Using Poppins to match the premium look closely
const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"] 
});

export const metadata: Metadata = {
  title: "YAJcomp - Aplikasi Pengaduan Sarana",
  description: "Aplikasi Pengaduan Sarana dan Prasarana Sekolah",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={poppins.className}>
        <div className="app-layout">
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
