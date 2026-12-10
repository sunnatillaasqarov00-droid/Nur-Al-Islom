# Nur Al Islom — Android (APK) va iOS (IPA) Mobil Ilovasi

Ushbu loyiha **Nur Al Islom** veb-saytini hech qanday dizayn va kontent o'zgarishlarisiz **Android (APK)** hamda **iOS (IPA / PWA)** ilovasiga aylantirish uchun **Capacitor** va **GitHub Actions** asosida tayyorlangan.

## Asosiy imkoniyatlar va takomillashtirishlar

- **Asl sayt 100% saqlangan:** 114 sura, 14 hadis, 49 tarixiy shaxs, Islom tarixi, Quiz, Yangiliklar, Duolar, Atamalar lug'ati va 4 til (O'zbek, Rus, Ingliz, Arab).
- **Maxsus Logo va Splash Screen:** Zumrad yashil (`#0B3D2E`) va oltin (`#C9A227`) ranglarda Android (`mdpi`–`xxxhdpi`, adaptive icon) hamda iOS (`AppIcon.appiconset` barcha o'lchamlar) ikonkalari tayyorlangan.
- **Oflayn saqlash (`localStorage`):** Sevimlilar, Yodlangan hadislar va Oyat xatcho'plari telefonda doimiy saqlanadi.
- **Android va iOS mosligi:**
  - iPhone notch / Dynamic Island va Android status-bar uchun `viewport-fit=cover` va `safe-area-inset` moslashtirilgan.
  - Android orqaga tugmasi (`Back`) ochiq oynalarni (modal) yopadi, keyin ilovadan chiqadi.
  - PWA (`manifest.json` + `sw.js`) orqali Safari'dan iPhone bosh ekraniga ham o'rnatish mumkin.

---

## GitHub orqali APK va iOS IPA olish (1 daqiqada)

1. Ushbu papkadagi **barcha fayllarni** (jumladan `.github` yashirin papkasini ham) yangi GitHub repository'ga yuklang (`git push` yoki GitHub web upload orqali).
2. GitHub repository sahifasida **Actions** bo'limiga o'ting.
3. **Build Android APK & iOS IPA** workflow avtomatik ishga tushadi (yoki **Run workflow** tugmasini bosing).
4. Jarayon tugagach (~3–5 daqiqa), pastdagi **Artifacts** bo'limidan yuklab oling:
   - **`Nur-Al-Islom-Android-APK`** → ichida to'g'ridan-to'g'ri telefonga o'rnatiladigan `NurAlIslom-debug.apk` va `NurAlIslom-release-unsigned.apk` bor.
   - **`Nur-Al-Islom-iOS-IPA`** → ichida `NurAlIslom-iOS-unsigned.ipa` bor (iPhone'ga AltStore, Sideloadly yoki Xcode orqali o'rnatish uchun).

> **Eslatma (iOS):** Apple qoidalariga ko'ra imzosiz `.ipa` faylni iPhone'ga o'rnatish uchun **AltStore / Sideloadly** (yoki Mac'da **Xcode** + Apple Developer hisobi) kerak bo'ladi. Yoki saytni GitHub Pages'ga qo'yib, iPhone Safari'da **Share → Add to Home Screen** orqali ham ilova sifatida o'rnatishingiz mumkin.
