import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalTable } from "@/components/legal-page";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = { title: "Cookie Policy", description: "How the United Business Alliance website uses cookies and similar technologies." };

export default function CookiePolicyPage() {
  return (
    <LegalPage
      current="/cookies"
      eyebrow="Legal"
      title="Cookie Policy"
      intro={<p>This policy explains how the United Business Alliance (“UBA”, “we”) website at {CONTACT.web} uses cookies and similar technologies. In short: <strong className="text-[#123b2d]">we do not use advertising, analytics or tracking cookies.</strong> Visitors to the public website receive no cookies from us. The only cookie we set is a security cookie for authorised staff who sign in to the administration area.</p>}
      sections={[
        ["What cookies are", <p key="a">Cookies are small text files a website stores in your browser. They can be strictly necessary for a site to work (for example, keeping you signed in), or used for other purposes such as measuring visits or showing advertising. Similar technologies, such as your browser’s local storage, work in a comparable way.</p>],
        ["Cookies we use", <>
          <LegalTable head={["Name", "Purpose", "Who receives it", "Duration", "Type"]} rows={[
            [<code key="n" className="text-xs">uba_admin_session</code>, "Keeps an authorised administrator securely signed in. It holds a random code only; your password is never stored in it.", "Only staff who sign in at /admin", "Up to 8 hours, or until you sign out", "Strictly necessary"],
          ]} />
          <p>The cookie is marked <em>HttpOnly</em> (scripts cannot read it), <em>Secure</em> (sent only over encrypted connections) and <em>SameSite=Lax</em> (protects against cross-site requests).</p>
        </>],
        ["Similar technologies", <>
          <LegalTable head={["Name", "Purpose", "Where stored", "Duration"]} rows={[
            [<code key="n" className="text-xs">uba-cookie-notice</code>, "Remembers that you have closed the cookie notice, so it is not shown again.", "Your browser’s local storage (not sent to us)", "Until you clear your browser data"],
          ]} />
        </>],
        ["Cookies we do not use", <p key="c">We do not use analytics cookies, advertising or marketing cookies, social-media tracking pixels, or cookies that build a profile of you. We do not sell or share browsing data.</p>],
        ["Third-party websites", <p key="d">Our pages link to other websites, such as our Facebook page and Google Maps for directions to our Central Office. Those services set their own cookies only if you choose to visit them, under their own cookie policies. Nothing from them is embedded in our pages.</p>],
        ["Consent", <p key="e">Strictly necessary cookies do not need your consent because the site cannot work securely without them. We show a short notice so you know how cookies are used. If we ever add optional cookies (such as analytics), we will update this policy and ask for your consent before setting them.</p>],
        ["Managing cookies", <p key="f">You can view, block or delete cookies in your browser settings. Blocking cookies does not affect the public website. Administrators who block cookies will not be able to sign in to the administration area.</p>],
        ["Changes and contact", <p key="g">We may update this policy when our website changes; the date above shows the latest version. For questions, contact the Secretariat at <a className="text-[#8d733d] underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or {CONTACT.phone}, or see our <Link className="text-[#8d733d] underline underline-offset-4" href="/privacy">Privacy Policy</Link>.</p>],
      ]}
    />
  );
}
