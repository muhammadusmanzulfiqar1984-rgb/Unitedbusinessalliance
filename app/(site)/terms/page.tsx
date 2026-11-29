import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms for using the United Business Alliance website." };

export default function TermsPage() {
  return (
    <LegalPage
      current="/terms"
      eyebrow="Legal"
      title="Terms of Use"
      intro={<p>These terms apply to your use of the United Business Alliance (“UBA”, “we”) website at {CONTACT.web}. By using the website you accept them. If you do not agree, please do not use the website.</p>}
      sections={[
        ["About the website", <p key="a">The website provides information about UBA, its leadership, organisational structure, positions, publications and activities. Only statements published on this website or UBA’s official channels speak for the Alliance.</p>],
        ["No affiliation or endorsement", <p key="b">UBA is an independent organisation. References to the Federation of Pakistan Chambers of Commerce & Industry (FPCCI), chambers, associations, government bodies or other organisations are for information only and do not imply their affiliation with, or endorsement of, UBA. Pakistan Business Forum (PBF) is a separate organisation.</p>],
        ["Accuracy of information", <p key="c">We work to keep the website accurate and up to date, but information is provided “as is” and may change without notice. It is general information, not legal, financial or professional advice. Election schedules and official notices should be confirmed from the issuing body.</p>],
        ["Intellectual property", <p key="d">The UBA name, logo, emblem, text, graphics and photographs on this website belong to UBA or are used with permission. You may view, share links to, and quote from the website for non-commercial purposes with attribution to United Business Alliance. You may not use the UBA name or logo in a way that suggests UBA’s endorsement, or reproduce the website’s content for commercial purposes, without written permission.</p>],
        ["Acceptable use", <>
          <p>You must not:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>attempt to access the administration area or any account without authorisation;</li>
            <li>interfere with the website’s security or operation, or introduce malicious code;</li>
            <li>impersonate UBA, its office-bearers or staff, or misrepresent your connection with UBA;</li>
            <li>use the website for any unlawful purpose, including under the Prevention of Electronic Crimes Act, 2016.</li>
          </ul>
        </>],
        ["Administration accounts", <p key="f">Access to the administration area is by invitation only. Account holders must keep their sign-in details confidential, use the access only for their assigned role, and tell the Secretariat promptly about any suspected misuse. All administrative actions are recorded.</p>],
        ["Links to other websites", <p key="g">The website links to external websites such as Facebook and Google Maps. We are not responsible for their content, availability or privacy practices.</p>],
        ["Limitation of liability", <p key="h">To the extent permitted by law, UBA is not liable for any loss arising from use of, or inability to use, the website or reliance on its content.</p>],
        ["Privacy and cookies", <p key="i">Our <Link className="text-[#8d733d] underline underline-offset-4" href="/privacy">Privacy Policy</Link> and <Link className="text-[#8d733d] underline underline-offset-4" href="/cookies">Cookie Policy</Link> explain how we handle personal information and cookies.</p>],
        ["Governing law", <p key="j">These terms are governed by the laws of Pakistan, and the courts at Lahore have jurisdiction over any dispute relating to them.</p>],
        ["Changes and contact", <p key="k">We may update these terms; the date above shows the latest version. Contact: United Business Alliance, {CONTACT.officeLabel}, {CONTACT.address} · {CONTACT.phone} · <a className="text-[#8d733d] underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>],
      ]}
    />
  );
}
