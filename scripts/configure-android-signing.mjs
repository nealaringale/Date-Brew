import fs from "node:fs";
import path from "node:path";

const gradlePath = path.resolve("android/app/build.gradle");
const keystoreBase64 = process.env.DATEBREW_UPLOAD_KEYSTORE_BASE64;
const storePassword = process.env.DATEBREW_KEYSTORE_PASSWORD;
const keyAlias = process.env.DATEBREW_KEY_ALIAS;
const keyPassword = process.env.DATEBREW_KEY_PASSWORD;

if (!keystoreBase64 || !storePassword || !keyAlias || !keyPassword) {
  throw new Error("Missing one or more DateBrew Android signing secrets.");
}
if (!fs.existsSync(gradlePath)) {
  throw new Error(\`Could not find Android Gradle file: \${gradlePath}\`);
}

const keystorePath = path.resolve("android/app/datebrew-upload-key.jks");
fs.writeFileSync(keystorePath, Buffer.from(keystoreBase64, "base64"));

let gradle = fs.readFileSync(gradlePath, "utf8");

if (!gradle.includes("signingConfigs {")) {
  const signingBlock = \`
    signingConfigs {
        release {
            storeFile file("datebrew-upload-key.jks")
            storePassword System.getenv("DATEBREW_KEYSTORE_PASSWORD")
            keyAlias System.getenv("DATEBREW_KEY_ALIAS")
            keyPassword System.getenv("DATEBREW_KEY_PASSWORD")
        }
    }
\`;
  if (!/android\s*\{/.test(gradle)) {
    throw new Error("Could not locate the android block in android/app/build.gradle.");
  }
  gradle = gradle.replace(/android\s*\{/, (match) => match + signingBlock);
}

if (!/buildTypes\s*\{[\s\S]*?release\s*\{/.test(gradle)) {
  throw new Error("Could not locate the release build type in android/app/build.gradle.");
}
if (!/release\s*\{[\s\S]*?signingConfig\s+signingConfigs\.release/.test(gradle)) {
  gradle = gradle.replace(
    /(buildTypes\s*\{\s*release\s*\{)/,
    "$1\n            signingConfig signingConfigs.release"
  );
}

fs.writeFileSync(gradlePath, gradle, "utf8");
console.log("DateBrew release signing is configured.");
