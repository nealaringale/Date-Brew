# DateBrew Android signing setup

The Android workflow can always build a debug APK. To create a signed release AAB that Google Play can accept, add a dedicated DateBrew upload key and configure these GitHub Actions repository secrets.

## 1. Create a new upload key

Keep this key separate from keys used for your other apps. Store the original JKS file and passwords in a secure backup location.

```powershell
keytool -genkeypair -v -keystore "$HOME\DateBrewSigning\datebrew-upload.jks" -keyalg RSA -keysize 2048 -validity 10000 -alias datebrew-upload
```

## 2. Encode the JKS for GitHub

Run in PowerShell:

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$HOME\DateBrewSigning\datebrew-upload.jks")) | Set-Clipboard
```

## 3. Add repository secrets

Open GitHub → Date-Brew → Settings → Secrets and variables → Actions, then add:

- `DATEBREW_UPLOAD_KEYSTORE_BASE64` — the Base64 text copied above
- `DATEBREW_KEYSTORE_PASSWORD` — the keystore password
- `DATEBREW_KEY_ALIAS` — `datebrew-upload`
- `DATEBREW_KEY_PASSWORD` — the key password

Never add the JKS file, passwords, or Base64 key to a commit, issue, or chat.

## 4. Build

Open Actions → DateBrew Android builds → Run workflow. The workflow will produce a debug APK and, when all four secrets exist, a signed release AAB.

The package name is `com.nealaringale.datebrew`. Confirm it before first Play upload; changing the package name later means creating a different Play app.
