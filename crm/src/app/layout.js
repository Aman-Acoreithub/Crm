import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// ✅ Alias both toasters
import { Toaster as SonnerToaster } from "sonner";
import { Toaster as HotToastToaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Selse CRM",
  description: "Customer Relationship Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}

        {/* Sonner toaster */}
        <SonnerToaster richColors position="top-center" />
        <HotToastToaster position="top-center" />
      </body>
    </html>
  );
}
