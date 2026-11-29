import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalTable } from "@/components/legal-page";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = { title: "Privacy Policy", description: "How United Business Alliance collects, uses and protects personal information." };

export default function PrivacyPolicyPage() {
  const mail = <a className="text-[#8d733d] underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
  return (
    <LegalPage
      current="/privacy"
      eyebrow="Legal"
      title="Privacy Policy"
      intro={<p>United Business Alliance (“UBA”, “we”) respects your privacy. This policy explains what personal information we handle through our website at {CONTACT.web}, why, and the choices you have. UBA’s Central Office is at {CONTACT.address}.</p>}
      sections={[
        ["Information we handle", <>
          <LegalTable head={["Who", "Information", "How we get it"]} rows={[
            ["Website visitors", "Technical information such as IP address, browser type and pages requested, recorded automatically in our hosting provider’s server logs.", "Automatically when you visit"],
            ["People who contact us", "Your name, organisation, email address and message.", "Our contact form opens your own email app; the message reaches us by email. The website itself does not store it."],
            ["Members and applicants", "Name, business or organisation, membership category, contact details, province, city, sector, chapter and membership status.", "From you, when you apply or join"],
            ["Office-bearers", "Name, photograph, designation, organisational unit, location, business, sector, biography and, if they choose, public contact details and social-media links.", "From the office-bearer or UBA’s records"],
            ["Administrators", "Name, email address, role, sign-in times and a securely hashed password.", "When an account is created and used"],
          ]} />
        </>],
        ["How we use it", <ul key="u" className="list-disc space-y-2 pl-5">
          <li>To answer enquiries and process membership applications.</li>
          <li>To maintain UBA’s membership register and organisational records.</li>
          <li>To publish UBA’s leadership on this website. Office-bearer profiles are public by nature of the role.</li>
          <li>To run, secure and protect the website, including detecting misuse and keeping an audit record of administrative changes.</li>
          <li>To meet our legal obligations.</li>
        </ul>],
        ["What we do not do", <p key="n">We do not sell personal information. We do not use advertising or analytics trackers. We do not use your information for automated decisions about you.</p>],
        ["Who we share it with", <>
          <p>We share information only as needed to operate the website and UBA’s work:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong className="text-[#123b2d]">Service providers</strong> that host and run the website on our behalf: Vercel (website hosting and photo storage) and Neon (database, located in Frankfurt, Germany). They process data under their own security and confidentiality commitments.</li>
            <li><strong className="text-[#123b2d]">The public</strong>, for office-bearer profiles and other information we deliberately publish.</li>
            <li><strong className="text-[#123b2d]">Authorities</strong>, where the law requires it.</li>
          </ul>
          <p>Because our providers operate internationally, information may be stored or processed outside Pakistan.</p>
        </>],
        ["How long we keep it", <ul key="r" className="list-disc space-y-2 pl-5">
          <li>Membership records: for as long as you are a member and for a reasonable period afterwards to keep accurate organisational records.</li>
          <li>Office-bearer appointment history: kept as a permanent institutional record. Former office-bearers’ profiles are archived and removed from public view.</li>
          <li>Administrator sign-in sessions: up to 8 hours. Audit records of administrative actions are kept to protect the integrity of UBA’s records.</li>
          <li>Hosting server logs: for the limited period set by our hosting provider.</li>
        </ul>],
        ["How we protect it", <p key="p">The website uses encrypted connections (HTTPS). Administrative access requires an individual account; passwords are stored only as secure hashes; accounts lock after repeated failed sign-ins; each administrator has only the permissions their role needs; and every administrative change is recorded in an audit log that cannot be edited. No system is perfectly secure, but we work to protect your information.</p>],
        ["Your choices and rights", <>
          <p>You may ask us to tell you what information we hold about you, correct it, or delete it where we are not required to keep it. Office-bearers may ask us to update or remove optional profile details such as contact information and social-media links. Members may ask to end their membership.</p>
          <p>To make a request, contact the Secretariat at {mail} or {CONTACT.phone}. We may need to confirm your identity before acting on a request.</p>
        </>],
        ["Cookies", <p key="c">We do not use advertising or tracking cookies. See our <Link className="text-[#8d733d] underline underline-offset-4" href="/cookies">Cookie Policy</Link> for details.</p>],
        ["Children", <p key="k">This website is intended for the business community and is not directed at children.</p>],
        ["Changes and contact", <p key="g">We may update this policy from time to time; the date above shows the latest version. Questions or concerns: United Business Alliance, {CONTACT.officeLabel}, {CONTACT.address} · {CONTACT.phone} · {mail}.</p>],
      ]}
    />
  );
}
