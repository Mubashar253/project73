import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Cosmic AI Hub",
  description: "Explore futuristic AI & cosmic innovations",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white font-sans">
        {/* Navbar */}
        <header className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 shadow-lg">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-2xl font-extrabold">🌌 Cosmic AI Hub</h1>
            <div className="flex gap-6 font-medium">
              <a href="#home" className="hover:text-gray-200">Home</a>
              <a href="#features" className="hover:text-gray-200">Features</a>
              <a href="#projects" className="hover:text-gray-200">Projects</a>
              <a href="#contact" className="hover:text-gray-200">Contact</a>
            </div>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
