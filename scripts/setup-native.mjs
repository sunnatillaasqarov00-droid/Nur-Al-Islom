import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

// 1. Android icons, splash & theme colors
const androidResDest = path.join(root, 'android', 'app', 'src', 'main', 'res');
if (fs.existsSync(androidResDest)) {
  copyDir(path.join(root, 'resources', 'android'), androidResDest);

  // Copy splash.png into drawable/splash.png
  const splashSrc = path.join(root, 'resources', 'splash.png');
  const drawableDir = path.join(androidResDest, 'drawable');
  if (fs.existsSync(splashSrc)) {
    fs.mkdirSync(drawableDir, { recursive: true });
    fs.copyFileSync(splashSrc, path.join(drawableDir, 'splash.png'));
  }

  // Ensure emerald status bar & primary colors in values/colors.xml
  const colorsFile = path.join(androidResDest, 'values', 'colors.xml');
  if (fs.existsSync(colorsFile)) {
    let xml = fs.readFileSync(colorsFile, 'utf8');
    if (!xml.includes('colorPrimary')) {
      xml = xml.replace(
        '</resources>',
        '    <color name="colorPrimary">#0B3D2E</color>\n    <color name="colorPrimaryDark">#071F18</color>\n    <color name="colorAccent">#C9A227</color>\n</resources>'
      );
      fs.writeFileSync(colorsFile, xml, 'utf8');
    }
  } else {
    fs.mkdirSync(path.dirname(colorsFile), { recursive: true });
    fs.writeFileSync(
      colorsFile,
      `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="colorPrimary">#0B3D2E</color>\n    <color name="colorPrimaryDark">#071F18</color>\n    <color name="colorAccent">#C9A227</color>\n</resources>\n`,
      'utf8'
    );
  }
  console.log('Android icons & colors configured.');
}

// 2. iOS AppIcon & Info.plist
const iosAppDir = path.join(root, 'ios', 'App', 'App');
if (fs.existsSync(iosAppDir)) {
  const appIconDest = path.join(iosAppDir, 'Assets.xcassets', 'AppIcon.appiconset');
  copyDir(path.join(root, 'resources', 'ios', 'AppIcon.appiconset'), appIconDest);

  const infoPlist = path.join(iosAppDir, 'Info.plist');
  if (fs.existsSync(infoPlist)) {
    let plist = fs.readFileSync(infoPlist, 'utf8');
    if (!plist.includes('UIStatusBarStyle')) {
      plist = plist.replace(
        '</dict>\n</plist>',
        '\t<key>UIStatusBarStyle</key>\n\t<string>UIStatusBarStyleLightContent</string>\n\t<key>UIViewControllerBasedStatusBarAppearance</key>\n\t<false/>\n</dict>\n</plist>'
      );
      fs.writeFileSync(infoPlist, plist, 'utf8');
    }
  }
  console.log('iOS AppIcon & Info.plist configured.');
}
