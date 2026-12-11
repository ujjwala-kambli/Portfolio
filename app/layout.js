import { Anton, Inter, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--display" });
const body = Inter({ subsets: ["latin"], variable: "--body" });
const sign = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--sign" });
export const metadata = { title: "Ujjwala Kambli — Web Developer Portfolio", description: "Designing and building digital experiences." };
export default function RootLayout({ children }) {
  return (<html lang="en" className={`${display.variable} ${body.variable} ${sign.variable}`}><body>{children}</body></html>);
}
