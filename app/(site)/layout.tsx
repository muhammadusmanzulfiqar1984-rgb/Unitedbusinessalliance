import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionRoller } from "@/components/motion-roller";
import { CookieNotice } from "@/components/cookie-notice";
export default function SiteLayout({children}:{children:React.ReactNode}){return <><SiteHeader/><MotionRoller initialNow={Date.now()}/><main>{children}</main><SiteFooter/><CookieNotice/></>}
