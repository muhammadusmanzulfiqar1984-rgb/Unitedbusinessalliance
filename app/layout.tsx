import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { metadataBase:new URL("https://www.uba.org.pk"), title:{default:"United Business Alliance | A National Business Platform",template:"%s | United Business Alliance"},description:"United Business Alliance — a national platform for business dialogue, trade development and economic policy engagement in Pakistan." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
