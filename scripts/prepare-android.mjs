import fs from 'node:fs';
import path from 'node:path';

const manifestPath = path.resolve('android/app/src/main/AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  throw new Error(`AndroidManifest.xml não encontrado: ${manifestPath}`);
}
let xml = fs.readFileSync(manifestPath, 'utf8');
const permissions = [
  'android.permission.INTERNET',
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.ACCESS_BACKGROUND_LOCATION',
  'android.permission.FOREGROUND_SERVICE',
  'android.permission.FOREGROUND_SERVICE_LOCATION',
  'android.permission.WAKE_LOCK'
];
for (const permission of permissions) {
  const escaped = permission.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const exists = new RegExp(`<uses-permission\\b(?=[^>]*\\bandroid:name=["']${escaped}["'])[^>]*/?>`).test(xml);
  if (!exists) {
    const tag = `    <uses-permission android:name="${permission}" />\n`;
    xml = xml.includes('<application')
      ? xml.replace('<application', `${tag}    <application`)
      : xml.replace('</manifest>', `${tag}</manifest>`);
  }
}
fs.writeFileSync(manifestPath, xml);
console.log('Permissões Android verificadas e aplicadas.');
