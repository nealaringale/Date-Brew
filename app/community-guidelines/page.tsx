import Link from "next/link";
import "../policy.css";

export const metadata = {
  title: "Community Guidelines | DateBrew",
  description: "DateBrew community and child-safety standards."
};

export default function GuidelinesPage() {
  return (
    <main className="policy-page">
      <div className="policy-brand"><span>☕</span> date<span>brew</span></div>
      <p className="policy-eyebrow">DATEBREW · COMMUNITY</p>
      <h1>Community guidelines</h1>
      <p className="policy-updated">Draft standards · 6 December 2026</p>
      <div className="policy-callout">These standards are a policy draft for the preview. A live dating service must pair them with working report, block, moderation, escalation, and child-safety contact processes before launch.</div>
      <h2>Adults only</h2>
      <p>DateBrew is designed for adults aged 18 and over. Do not create an account, share content, or contact people through DateBrew if you are under 18. Do not misrepresent your age.</p>
      <h2>Zero tolerance for child sexual exploitation</h2>
      <p>Child sexual abuse and exploitation (CSAE), child sexual abuse material (CSAM), grooming, sexualisation of minors, or attempts to solicit, create, possess, or distribute exploitative material involving minors are strictly prohibited. We will act on reports, remove violating material, preserve appropriate evidence where legally required, and report confirmed CSAM to the relevant authorities as required by applicable law.</p>
      <h2>Respect and consent</h2>
      <ul>
        <li>Respect boundaries and consent. A match is not consent to receive messages, images, or meet in person.</li>
        <li>Do not harass, threaten, stalk, intimidate, blackmail, or discriminate against anyone.</li>
        <li>Do not post intimate images of another person without their explicit consent.</li>
        <li>Do not impersonate another person or use misleading identity details.</li>
      </ul>
      <h2>Fraud, scams, and harmful conduct</h2>
      <p>Do not solicit money, promote scams, share malicious links, facilitate trafficking, or use DateBrew to arrange illegal activity.</p>
      <h2>Reporting and blocking</h2>
      <p>The current preview contains sample profiles only. Its “Hide profile” interaction is local to the device and is not a real report or enforcement system. Before a public dating launch, DateBrew must provide clearly labelled, accessible in-app options to report content and users and to block users, along with a staffed process for reviewing reports and taking timely action.</p>
      <h2>Child-safety contact and feedback</h2>
      <p>A designated child-safety point of contact and a user feedback channel must be published here and in the app before a public social or dating release. The publisher must be able to receive safety notifications, investigate reports, and coordinate with relevant authorities.</p>
      <h2>Enforcement</h2>
      <p>For the live service, violations may result in content removal, account suspension, account termination, and reports to law-enforcement or child-protection authorities where required.</p>
      <Link className="policy-back" href="/">← Back to DateBrew</Link>
    </main>
  );
}
