import "./globals.css";
import { Inter } from "next/font/google";
import TransitionProvider from "@/components/TransitionProvider";

const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "Lama Dev Portfolio App",
  description: "The Best animeded Portfolio page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TransitionProvider>{children}</TransitionProvider>
      </body>
    </html>
  );
}
