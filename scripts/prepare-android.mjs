import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const packageId = "com.meridian.datebrew";
const capacitorPath = path.join(root, "capacitor.config.ts");
const gradlePath = path.join(root, "android/app/build.gradle");
const manifestPath = path.join(root, "android/app/src/main/AndroidManifest.xml");
const variablesPath = path.join(root, "android/variables.gradle");
const drawableDir = path.join(root, "android/app/src/main/res/drawable");
const iconPath = path.join(drawableDir, "datebrew_mark.xml");

if (!fs.existsSync(capacitorPath) || !fs.existsSync(gradlePath) || !fs.existsSync(manifestPath)) {
  throw new Error("Android project files are missing. Run npx cap add android first.");
}
const config = fs.readFileSync(capacitorPath, "utf8");
if (!config.includes('appId: "' + packageId + '"')) {
  throw new Error("capacitor.config.ts must declare " + packageId);
}

fs.mkdirSync(drawableDir, { recursive: true });
const icon = [
  '<vector xmlns:android="http://schemas.android.com/apk/res/android"',
  '    android:width="108dp"',
  '    android:height="108dp"',
  '    android:viewportWidth="108"',
  '    android:viewportHeight="108">',
  '    <path android:fillColor="#315B49" android:pathData="M0,0h108v108h-108z"/>',
  '    <path android:fillColor="#FFFEFA" android:pathData="M27,34h47l-4,35c-0.8,7-6.7,12-13.7,12h-11.6c-7,0-12.9-5-13.7-12z"/>',
  '    <path android:fillColor="#315B49" android:pathData="M69,43h8c9,0 13,6 13,13s-4,13-13,13h-8v-7h8c4,0 6-2 6-6s-2-6-6-6h-8z"/>',
  '    <path android:fillColor="#315B49" android:pathData="M40,24v7h-5v-7zM54,18v13h-5v-13zM68,24v7h-5v-7z"/>',
  '    <path android:fillColor="#E97862" android:pathData="M53.5,49c-5-6-14,1-7,8l7,7 7-7c7-7-2-14-7-8z"/>',
  '</vector>'
].join("\n");
fs.writeFileSync(iconPath, icon, "utf8");

let gradle = fs.readFileSync(gradlePath, "utf8");
if (/namespace\s+["'][^"']+["']/.test(gradle)) {
  gradle = gradle.replace(/namespace\s+["'][^"']+["']/, 'namespace "' + packageId + '"');
} else {
  gradle = gradle.replace(/android\s*\{/, 'android {\n    namespace "' + packageId + '"');
}

const defaultConfigPattern = /(defaultConfig\s*\{)([\s\S]*?)(\n\s*\})/;
const match = gradle.match(defaultConfigPattern);
if (!match) throw new Error("Could not find defaultConfig block in android/app/build.gradle.");
let defaultConfig = match[2];
function setProperty(block, name, value) {
  const pattern = new RegExp("(^\\s*" + name + "\\s*(?:=\\s*)?)(?:" + '"[^"]*"|' + "'[^']*'|[0-9]+)", "m");
  const rendered = name === "versionCode" ? String(value) : '"' + value + '"';
  if (pattern.test(block)) return block.replace(pattern, "$1" + rendered);
  return "\n        " + name + " " + rendered + block;
}

defaultConfig = setProperty(defaultConfig, "applicationId", packageId);
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const runNumber = Number.parseInt(process.env.GITHUB_RUN_NUMBER || "1", 10);
if (!Number.isSafeInteger(runNumber) || runNumber < 1) throw new Error("Invalid GitHub Actions run number.");
defaultConfig = setProperty(defaultConfig, "versionCode", 1000 + runNumber);
defaultConfig = setProperty(defaultConfig, "versionName", pkg.version);
gradle = gradle.replace(defaultConfigPattern, match[1] + defaultConfig + match[3]);
fs.writeFileSync(gradlePath, gradle, "utf8");

let manifest = fs.readFileSync(manifestPath, "utf8");
manifest = manifest.replace(/package=["'][^"']+["']/, 'package="' + packageId + '"');
manifest = manifest.replace('android:icon="@mipmap/ic_launcher"', 'android:icon="@drawable/datebrew_mark"');
manifest = manifest.replace('android:roundIcon="@mipmap/ic_launcher_round"', 'android:roundIcon="@drawable/datebrew_mark"');
fs.writeFileSync(manifestPath, manifest, "utf8");

if (fs.existsSync(variablesPath)) {
  const lines = fs.readFileSync(variablesPath, "utf8").split(/\r?\n/);
  const updated = lines.map((line) => {
    if (line.trim().startsWith("compileSdkVersion")) return line.replace(/=.*/, "= 36");
    if (line.trim().startsWith("targetSdkVersion")) return line.replace(/=.*/, "= 36");
    if (line.trim().startsWith("buildToolsVersion")) return line.replace(/=.*/, "= '36.0.0'");
    return line;
  });
  fs.writeFileSync(variablesPath, updated.join("\n"), "utf8");
}

const finalGradle = fs.readFileSync(gradlePath, "utf8");
if (!new RegExp('applicationId\\s*["\\']' + packageId + '["\\']').test(finalGradle)) {
  throw new Error("Generated Gradle applicationId is not " + packageId);
}
if (!new RegExp('namespace\\s*["\\']' + packageId + '["\\']').test(finalGradle)) {
  throw new Error("Generated Gradle namespace is not " + packageId);
}
console.log("Android package ID enforced: " + packageId + " | versionCode: " + (1000 + runNumber) + " | versionName: " + pkg.version);
