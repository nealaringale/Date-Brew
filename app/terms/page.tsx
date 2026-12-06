import Link from "next/link";
import "../policy.css";

export const metadata = {
  title: "Terms | DateBrew",
  description: "Preview terms for DateBrew."
};

export default function TermsPage() {
  return (
    <main className="policy-page">
      <div className="policy-brand"><span>☕</span> date<span>brew</span></div>
      <p className="policy-eyebrow">DATEBREW · PREVIEW</p>
      <h1>Terms of use</h1>
      <p className="policy-updated">Draft · 6 December 2026</p>
      <div className="policy-callout">This is a starter draft, not a reviewed legal agreement. The publisher must obtain appropriate legal review and complete the publisher/contact details before public release.</div>
      <h2>Preview status</h2>
      <p>This build is a demonstration of the DateBrew interface. It does not provide live dating, account registration, verified profiles, real matching, or messages delivered to other users. All displayed profiles are sample content.</p>
      <h2>Eligibility</h2>
      <p>DateBrew is intended only for people aged 18 or older. The current date-of-birth screen is a self-declared preview gate and does not by itself establish a person&apos;s identity or age.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the preview, attempt to interfere with its operation, or use any future DateBrew service to harass, defraud, exploit, or endanger others.</p>
      <h2>Future live service</h2>
      <p>Before enabling real accounts or user-generated content, DateBrew will publish complete terms covering account responsibilities, payments if any, content licences, moderation, user safety, reporting, account deletion, liability, dispute resolution, and applicable law.</p>
      <h2>Publisher contact</h2>
      <p>The DateBrew publisher must add a monitored public contact address and legal entity or developer details before public release.</p>
      <Link className="policy-back" href="/">← Back to DateBrew</Link>
    </main>
  );
}
