import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata = {
  title: "AI Smart Healthcare Assistant",
  description: "A smart healthcare assistant for prediction, doctors, appointments, reminders, and chatbot support."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${spaceGrotesk.variable} font-body text-ink antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
