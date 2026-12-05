# موقع إير برو | AirPro

موقع عربي ثابت مبني بإطار **Astro 4** لعرض خدمات تأسيس وتركيب وصيانة الشفاطات والبلاورات وهود المطاعم وشبكات الدكت والتهوية في جميع أنحاء مصر (`https://airpro-eg.com`).

## الأوامر الأساسية

```powershell
npm install
npm run dev
npm run build
npm run seo:check
npx astro check
npm run preview
```

- يعمل البناء المحلي افتراضيًا في وضع المسودة (`noindex,follow` وخريطة موقع فارغة).
- لتفعيل وضع الإطلاق في بيئة الإنتاج فقط، يُضبط `SITE_URL=https://airpro-eg.com` و`SITE_LAUNCH_READY=true` قبل البناء.
- يفحص الأمر `npm run seo:check` مخرجات `dist/` بعد البناء (العناوين والأوصاف، تفرد `H1`، خريطة الكلمات المفتاحية، الروابط الداخلية، السكيما، `og:image`، والأيقونات وخريطة الموقع).

## المراجع الداخلية

- إرشادات البنية والسيو والمحتوى: `AGENTS.md`
- قائمة تجهيز ومعايير الإطلاق: `docs/launch-checklist.md`
