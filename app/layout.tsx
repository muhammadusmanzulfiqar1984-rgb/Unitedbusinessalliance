import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { metadataBase:new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL?`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`:"https://united-business-alliance.vercel.app"), title:{default:"United Business Alliance | A National Business Platform",template:"%s | United Business Alliance"},description:"United Business Alliance — a national platform for business dialogue, trade development and economic policy engagement in Pakistan." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
