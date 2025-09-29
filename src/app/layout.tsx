import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pizza Shop",
  description: "Delicious Pizza Shop built with Next.js 15 + Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-red-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🍕 Pizza Shop</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-red-600 text-white p-4 text-center mt-8">
          © {new Date().getFullYear()} Pizza Shop. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
