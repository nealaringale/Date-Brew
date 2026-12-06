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

## Generate the Android project

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Open the generated `android/` folder in Android Studio to run the app on a device or emulator.

The package ID is currently `com.nealaringale.datebrew`. Choose this carefully before the first Play Store release: changing the package ID later means publishing a separate app.

## Android CI preview

The workflow at `.github/workflows/android-build.yml` creates an Android project in GitHub Actions, builds a debug APK and a release AAB, and uploads them as a workflow artifact.

**The release AAB produced by the current workflow is unsigned. It is a build preview, not ready for Play Console upload.** Configure a private upload key and signing secrets before creating a Play-ready AAB. Never commit a keystore or passwords to this repository.

The Android build should target Android 16 / API 36 or higher for new Google Play submissions under the current target API requirement.

## Important: this is not yet a public dating service

The people shown in the app are demo profiles. Likes, matches, and messages are local demo state and do not reach another person. The current project has no production authentication, database, profile uploads, real-time messaging, report/moderation service, or verified age process.

Before a public dating release, add and test:
1. Real user registration, login, profile ownership, and account deletion.
2. A production database and APIs for profiles, likes, matches, and messaging.
3. Working report and block controls, content moderation, and an abuse-response workflow.
4. Child Safety Standards, a published child-safety point of contact, and an in-app feedback mechanism.
5. Google Play's Restrict Minor Access functionality for dating apps and the required Play Console declarations.
6. A final privacy policy that matches the actual production data flows, plus terms and community guidelines.
7. Secure image uploads, rate limits, spam/abuse protections, and crash reporting.

The DOB screen in this preview is a self-declared age gate only. It does not replace Google Play's required minor-blocking tools or stronger age assurance where required.

## Current routes

- `/` — discovery preview
- `/privacy` — privacy notice for this preview
- `/community-guidelines` — community and child-safety standards draft
- `/terms` — terms draft

Start local. Make meeting people feel human. Encourage meaningful conversations over endless swiping.
