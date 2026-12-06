import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const manifestPath = path.join(root, "android/app/src/main/AndroidManifest.xml");
const variablesPath = path.join(root, "android/variables.gradle");
const drawableDir = path.join(root, "android/app/src/main/res/drawable");
const iconPath = path.join(drawableDir, "datebrew_mark.xml");

if (!fs.existsSync(manifestPath)) {
  throw new Error("AndroidManifest.xml was not generated. Run npx cap add android first.");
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

let manifest = fs.readFileSync(manifestPath, "utf8");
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

console.log("DateBrew Android icon and API 36 target configured.");
