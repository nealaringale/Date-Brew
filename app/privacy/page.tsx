import Link from "next/link";
import "../policy.css";

export const metadata = {
  title: "Privacy Notice | DateBrew",
  description: "Privacy information for the DateBrew app preview."
};

export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <div className="policy-brand"><span>☕</span> date<span>brew</span></div>
      <p className="policy-eyebrow">DATEBREW · PREVIEW</p>
      <h1>Privacy notice</h1>
      <p className="policy-updated">Last updated: 6 December 2026</p>
      <div className="policy-callout">This notice describes the current preview build only. It must be reviewed and replaced before DateBrew accepts real user accounts or launches as a live dating service.</div>
      <h2>What this preview does</h2>
      <p>The current preview displays sample profile information and remote photos. The names, biographies, and interactions shown in the discovery experience are demonstration content, not real member accounts.</p>
      <h2>Information stored on your device</h2>
      <p>The preview stores a simple adult-confirmation flag in your browser or app WebView storage after you complete the date-of-birth screen. Your date of birth is checked on the device and is not saved by this preview. Likes, matches, and messages are held in page memory and are cleared when the app session is restarted.</p>
      <h2>Information sent to services</h2>
      <p>The preview does not provide registration, user profile uploads, location tracking, payments, advertising, analytics, or server-side messaging. Profile photographs are loaded from Unsplash image delivery URLs; when your device requests those images, the image service may receive ordinary request information such as your IP address and browser or device headers.</p>
      <h2>Location</h2>
      <p>The city selector is a local preview setting. The app does not request GPS permission or access your precise location.</p>
      <h2>Children&apos;s privacy</h2>
      <p>DateBrew is intended for adults aged 18 and over. This preview&apos;s date-of-birth screen is self-declared and is not a full age-verification system. The production dating service will use the applicable Google Play minor-restriction tools and age safeguards.</p>
      <h2>Future versions</h2>
      <p>When accounts, messaging, profile uploads, or other online features are introduced, this notice must be updated to describe the real data collected, retention, sharing, deletion, and security practices. Do not use this preview notice as the final production privacy policy.</p>
      <h2>Contact</h2>
      <p>A public privacy contact address must be added by the DateBrew publisher before public release.</p>
      <Link className="policy-back" href="/">← Back to DateBrew</Link>
    </main>
  );
}
