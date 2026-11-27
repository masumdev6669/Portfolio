import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MD. Mahbub Alam Masum | Full Stack Developer",
  description:
    "Portfolio of MD. Mahbub Alam Masum, a Full Stack Developer from Dhaka, Bangladesh.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
