import type { Metadata } from "next";
import "./globals.css";
import SupportWidget from "./support-widget";
export const metadata: Metadata = {title:"SophiaFanpage | Official Creator Page",description:"The official SophiaFanpage membership community. Adults 18+ only."};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}<SupportWidget /></body></html>; }