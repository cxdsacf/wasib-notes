# Wasib Notes v7.2.0

## v7.2 mein naya
Header mein Settings icon (bell hata), neeche Developer wapas, Developer page par Contact aur Info sab se upar, naye Tools, Sticky notes aur Highlights sheets (icon tiles, 8 note styles, stickers), H par chhota slide popup (Text, H1 se H6), AI se aaye table, chart aur diagrams modern panel design mein jinka text edit ho sakta hai (graphic select karke pencil), graphics aur images text ki lines par exact fit hote hain, aur PDF export taqreeban 4 guna tez (Fast, Normal, Sharp quality).

## v7.1 mein naya
Bottom navigation 2+2 balanced (Developer ab Settings > About aur Menu mein), editor footer groups mein, Developer page par 16 features, PDF mein logo hamesha, AI Format ab 9 naye diagram types (flow, cycle, timeline, mindmap, tree, compare, stats, venn, pyramid) banata hai sirf table nahi, images aur graphics text ki lines ke saath anchored rehte hain, drag/resize sahi chalta hai, poora notebook ek hi continuous page hai.

## Is zip mein kya kya hai
`www` (poori app: code, fonts, icons, pdf.js, OCR engine), `scripts`, `signing`, `.github/workflows` (2 files), `package.json`, `package-lock.json`, `capacitor.config.json`, `.gitignore`. Android ka `android` folder zip mein nahi hota, wo GitHub Actions har build par khud banata hai.

## GitHub par upload
1. Zip ko unzip karein, naya ya purana repo (Public) kholen.
2. Unzip hue folder ki SAARI cheezein upload karein: `www`, `scripts`, `signing`, `package.json`, `package-lock.json`, `capacitor.config.json`, `README-GITHUB-APK.md` aur `.github`.
3. Agar `.github` upload nahi hota (ya zip repo root par daalte hain): GitHub par Add file > Create new file se `.github/workflows/android-apk.yml` aur `.github/workflows/ota-sign.yml` banayein aur is zip wali files ka text paste karein. Workflow files zip se khud update nahi hotin.
4. Actions > Build Android APK > Run workflow. Artifact download karke install karein (purane app ke upar update ho jata hai, data safe rehta hai).

## v7 mein naya
Single long page PDF export, Trash (30 din), App Lock (PIN + fingerprint), Camera text scan (OCR, English + Urdu, offline), links ko image/video card mein badalna (PDF mein bhi), paragraph font 1px chhota, aur saare bug fixes.

## Settings page
Neeche menu mein Developer ke saath Settings ka button hai (Menu mein bhi). Wahan se: app lock (PIN, fingerprint, auto-lock), paragraph aur H1 se H6 ke size aur colour, line spacing, paper, alignment, edit mode, autosave, link embed, OCR language, PDF quality, branding, theme, backup, Trash, update aur reset ek hi jagah milte hain.

## Update (bina naye APK ke)
`www/app-body.txt`, `www/css/style.css`, `www/js/app.js`, `www/js/lock.js`, `www/js/embed.js`, `www/js/settings.js`, `www/js/ui.js`, `www/js/scan.js`, `www/js/ai/format.js`, `www/js/pdf/*.js` badalne par naya APK nahi chahiye. `index.html`, `js/boot.js`, `lib/`, icons, manifest/config, `package.json` badalne par naya APK chahiye.

## Pehli baar v7 install karne se pehle
App ke Menu > Backup se backup bana lein. Version number ab har build par khud barhta hai.

## Release signing (optional, behtar security)
Abhi APK public `signing/debug.keystore` se sign hota hai. Zyada safe tareeqa: apni private key banayein (`keytool -genkeypair -v -keystore release.jks -alias wasib -keyalg RSA -keysize 2048 -validity 10000`), phir GitHub Settings > Secrets > Actions mein `KEYSTORE_B64` (`base64 -w0 release.jks`), `KEYSTORE_PASS`, `KEY_ALIAS`, `KEY_PASS` save karein. Workflow khud signed release APK banayega. Dhyan: key badalne par purani app uninstall karni hogi, is liye pehle Backup banayein.

## Signed live update (optional)
1. Apne computer par `node scripts/ota-keygen.mjs` chalayein.
2. `signing/ota-pub.json` repo mein commit karein, private key GitHub Secret `OTA_PRIVATE_KEY` mein rakhein.
3. Naya APK build karein. Us ke baad sirf wahi update install hoga jis par aap ki signature ho.

## Camera / OCR
Scan ke liye Menu > Scan text ya editor ke Tools > Scan text. Chhapa hua text behtar parha jata hai, haath ki likhawat nahi.

## Links
Notebook mein koi bhi link paste karein ya likh kar space/Enter dabayein: image seedha image ban jati hai, YouTube/Vimeo/video aur web links card ban jate hain (PDF mein bhi nazar aate hain). View mode mein card par tap karne se video chalti hai. Settings mein Auto-embed links band kar sakte hain, ya Tools > Link se khud add karein.

## Release checklist
`V` in `www/sw.js`, `VER` in `www/js/app.js` aur `version` in `package.json` barhayein.
