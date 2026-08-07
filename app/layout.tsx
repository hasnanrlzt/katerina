import type { Metadata } from "next";
import "@/assets/css/index.css";
import "./globals.css";
import "@/libs/thousands"
import Toaster from "@/components/Tiers/Toaster";

export const metadata: Metadata = {
  title: {
    template: " %s | Katerina ",
    default: "Katerina",
  },
  description: "Western, Asian, & Healty Food",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main
      className="container max-w-sm mx-auto flex flex-col gap-y-5 relative"
    >
        {children}
        </main>
        {modal}
        <Toaster/>
      </body>
    </html>
  );
}
