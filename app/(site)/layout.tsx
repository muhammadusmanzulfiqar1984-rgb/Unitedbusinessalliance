import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionRoller } from "@/components/motion-roller";
export default function SiteLayout({children}:{children:React.ReactNode}){return <><SiteHeader/><MotionRoller/><main>{children}</main><SiteFooter/></>}
