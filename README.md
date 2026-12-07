# DateBrew ☕💚

**Meet cute, meet local.**

DateBrew is a city-first dating app preview focused on Pune and Nashik.

## What's in this preview

- Responsive discovery home with mobile bottom navigation
- Pune and Nashik city switcher
- Search and discovery filters
- Sample profile cards and profile detail view
- Demo likes, simulated matches, and local chat preview
- 18+ date-of-birth confirmation screen (a UX gate only; not identity verification)
- A visible notice that sample profiles are not real DateBrew members
- Preview privacy notice, terms draft, and community-safety standards draft

## Tech stack

- Next.js 16.5
- React 19
- TypeScript
- Tailwind CSS 4
- Capacitor 8.6.3 for Android packaging

## Run the web preview

Use Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Generate the Android project locally

```bash
npm install
npm run build
npx cap add android
npx cap sync android
node scripts/prepare-android.mjs
npx cap open android
```

Open the generated `android/` folder in Android Studio to run the app on a device or emulator.

The Play Store package ID is `com.meridian.datebrew`. The Android build script enforces it in Gradle `namespace` and `applicationId`, and CI inspects the compiled AAB manifest before uploading the build artifact. Keep this exact ID for every future Android release.

## Android GitHub Actions build

Run the workflow from **GitHub → Actions → DateBrew Android builds → Run workflow**.

- A debug APK is built and uploaded as a workflow artifact.
- A signed release AAB is built only when all four upload-signing secrets have been configured.
- Without signing secrets, the workflow deliberately does not create a release AAB.
- The artifact is not uploaded to Play Console automatically.

See [Android upload-key setup](docs/ANDROID_SIGNING.md) for the steps to create a dedicated DateBrew upload key and add it as GitHub Actions secrets. Keep the original keystore and passwords backed up securely. Never commit them to this repository or reuse an upload key from another app.

The Android build targets Android 16 / API 36 for new Google Play submissions under the current requirement.

## Privacy policy and GitHub Pages

The public DateBrew privacy policy is published from `public-pages/privacy-policy/index.html`.

Expected public URL:

```text
https://nealaringale.github.io/Date-Brew/privacy-policy/
```

The GitHub Actions workflow at `.github/workflows/github-pages.yml` deploys the policy whenever its source changes. For the first deployment, open **Repository Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. Then check the `Publish DateBrew Privacy Policy to GitHub Pages` workflow in the Actions tab and wait for a successful deployment.

Use the public URL above in the Google Play Console Privacy Policy field only after the Pages deployment succeeds and the URL opens publicly in a private/incognito browser.

The policy describes the current sample-data preview. It must be updated before real accounts, uploads, messaging, location features, analytics, ads or other data processing are enabled. The Play Store listing's **App support** email must be configured and monitored because the policy directs privacy enquiries there.

## Important: not yet a public dating service

The people shown in the app are sample profiles. Likes, matches, and messages are local demo state and do not reach another person. The current project has no production authentication, database, profile uploads, real-time messaging, report/moderation service, or verified age process.

**Do not publish this preview as a functioning dating service yet.** Before a public dating release, add and test:

1. Real user registration, login, profile ownership, and account deletion.
2. A production database and APIs for profiles, preferences, likes, matches, and messaging.
3. Clearly labelled, working in-app reporting and blocking for both users and content, with a staffed moderation process.
4. Published Child Safety Standards, an in-app feedback mechanism, and a named child-safety point of contact.
5. Google Play's Restrict Minor Access functionality for dating apps and the required Play Console declarations.
6. A final privacy policy that matches the actual production data flows, plus reviewed terms and community guidelines.
7. Secure image uploads, rate limits, spam/abuse protections, crash reporting, and a way for users to delete their accounts and data.

The DOB screen in this preview is a self-declared age gate only. It does not replace Google Play's required minor-blocking tools or stronger age assurance where required. The policy pages in this repository are preview drafts and must not be submitted as final legal documents or compliance evidence.

## Current routes

- `/` — discovery preview
- `/privacy` — privacy notice for this preview
- `/community-guidelines` — community and child-safety standards draft
- `/terms` — terms draft

Start local. Make meeting people feel human. Encourage meaningful conversations over endless swiping.


<!-- Android release workflow refresh: 2026-12-07 -->
