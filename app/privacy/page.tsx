import Link from "next/link";
import "../policy.css";

const hostedPolicy = "https://nealaringale.github.io/Date-Brew/privacy-policy/";

export const metadata = {
  title: "Privacy Policy | DateBrew",
  description: "The privacy policy for DateBrew by Meridian."
};

export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <div className="policy-brand"><span>☕</span> date<span>brew</span></div>
      <p className="policy-eyebrow">MERIDIAN · DATEBREW</p>
      <h1>Privacy Policy</h1>
      <p className="policy-updated">Effective date: 7 December 2026 · Last updated: 7 December 2026</p>
      <div className="policy-callout">
        <strong>Current preview version.</strong> This policy describes the DateBrew Android preview. It displays sample profiles and demo interactions only. It does not currently provide member registration, real user profiles, server-side likes or matches, or messages delivered to other people. We will update this policy before launching features that change these data practices.
      </div>

      <h2>1. Who we are and what this policy covers</h2>
      <p>DateBrew is a dating-app interface preview published under the Meridian brand. “We”, “us” and “our” refer to the DateBrew publisher. This policy covers the current Android preview and the companion privacy-policy webpage.</p>

      <h2>2. Information the current app processes</h2>
      <p><strong>Date of birth and adult confirmation.</strong> The app asks you to enter a date of birth to check locally whether you are at least 18. The entered date is evaluated on your device and is not sent to DateBrew servers or saved as a date of birth. If the check succeeds, the app stores a simple confirmation value (“yes”) in local app/browser storage so the prompt does not appear on every visit.</p>
      <p><strong>Demo interactions.</strong> Likes, passes, undo actions, profile views, searches, city selection, simulated matches and demo messages are held in temporary app memory. They are not sent to a server or another member and are cleared when the app page/session is restarted.</p>
      <p><strong>Sample profiles.</strong> Names, ages, biographies, interests and cards in this preview are demonstration content, not accounts belonging to DateBrew members.</p>
      <p><strong>Profile photographs.</strong> Sample photographs load from Unsplash image-delivery URLs. When your device requests an image, Unsplash and its delivery providers may receive technical request information such as your IP address, device/browser headers, requested image and request time. See the <a href="https://unsplash.com/privacy" target="_blank" rel="noreferrer">Unsplash Privacy Policy</a>.</p>
      <p><strong>Location and permissions.</strong> The Pune/Nashik selector is a local preview setting. The current app does not request GPS or precise location, contacts, photos, camera, microphone, SMS, call logs or payment details. It does not create a location history.</p>
      <p><strong>Accounts and communications.</strong> The preview has no sign-up, login, account database, user-uploaded profile photos, real-time chat, push-notification service, payments, advertising SDK or in-app analytics. It does not receive or store messages from other users.</p>

      <h2>3. Information processed when you visit this policy webpage</h2>
      <p>This page is hosted by GitHub Pages. GitHub may log visitors’ IP addresses and technical request information for security and service operation. This is website-hosting activity, separate from DateBrew’s demo interactions. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noreferrer">GitHub Privacy Statement</a>.</p>

      <h2>4. How information is shared</h2>
      <p>DateBrew does not currently operate a user-data backend and does not sell personal information. Demo likes, passes, matches and messages are not sent to DateBrew or other users. Technical information may be processed by:</p>
      <ul>
        <li><strong>Unsplash and image-delivery providers</strong>, to deliver the sample photographs requested by your device.</li>
        <li><strong>GitHub</strong>, to host this privacy-policy webpage and process technical information associated with page visits.</li>
        <li><strong>Google Play and Android</strong>, which process information under their own terms and privacy disclosures when you discover, install or update the app.</li>
      </ul>
      <p>The current preview does not use advertising networks, analytics providers, payment processors or data brokers.</p>

      <h2>5. Storage, retention and deletion</h2>
      <ul>
        <li>The adult-confirmation flag remains in local app/browser storage until that storage is cleared or the app is uninstalled.</li>
        <li>Demo likes, passes, matches, hidden-profile choices, searches and messages exist only in temporary app memory and are cleared when the app session is restarted.</li>
        <li>DateBrew does not currently have user accounts or a server-side member database to delete.</li>
        <li>To remove the local adult-confirmation flag, clear DateBrew app storage in Android settings or uninstall the app. Uninstalling also clears the app’s local data.</li>
        <li>Unsplash and GitHub retain technical request logs according to their own policies and practices.</li>
      </ul>
      <p>If future versions introduce accounts or server-side data, we will publish an in-app and web-based account/data deletion process before enabling those features.</p>

      <h2>6. Security and international processing</h2>
      <p>The preview is designed not to send demo interactions or the entered date of birth to a DateBrew backend. The adult-confirmation flag is a basic local preference, not identity verification or a secure account credential. Third-party hosting and image services may process technical request information in countries other than your own, subject to their privacy and security practices.</p>

      <h2>7. Adults only</h2>
      <p>DateBrew is intended for adults aged 18 and over and is not designed for children. The preview’s date-of-birth prompt is self-declared; it is not identity verification or a complete age-assurance system. Anyone under 18 must not use the app.</p>

      <h2>8. Changes to this policy</h2>
      <p>We may update this policy when the app changes, when service providers change, or when legal and platform requirements change. The effective and last-updated dates will be revised when a new version is published. We will update the policy before launching features that materially change data collection or sharing.</p>

      <h2>9. Contact and privacy enquiries</h2>
      <p><strong>DateBrew · Meridian</strong></p>
      <p>For privacy questions or requests, contact the developer using the support email displayed in the DateBrew Google Play Store listing under “App support”. Include “DateBrew Privacy” in the subject. Do not send passwords, identity documents or other sensitive information unless we specifically provide a secure channel.</p>

      <p><a href={hostedPolicy} target="_blank" rel="noreferrer">Open the public DateBrew Privacy Policy</a></p>
      <Link className="policy-back" href="/">← Back to DateBrew</Link>
    </main>
  );
}
