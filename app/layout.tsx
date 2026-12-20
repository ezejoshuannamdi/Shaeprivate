import type { Metadata } from "next";
import "./globals.css";
import SupportWidget from "./support-widget";
export const metadata: Metadata = {title:"ShaeFanpage | Official Creator Page",description:"The official ShaeFanpage membership community. Adults 18+ only."};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}<SupportWidget /></body></html>; }