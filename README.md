# Mohamed Adel — 3D Portfolio

موقع شخصي تفاعلي لعرض نبذة عن محمد عادل، التقنيات التي يستخدمها، ومشاريعه وطرق التواصل معه. يدعم العربية والإنجليزية، ويعمل على الكمبيوتر والهاتف.

## المميزات

- مشهد لوحة مفاتيح ثلاثية الأبعاد مبني باستخدام Three.js وReact Three Fiber.
- أربعة ثيمات موسمية، مع حفظ اختيار الثيم واللغة.
- دعم العربية باتجاه RTL والإنجليزية باتجاه LTR.
- عرض المشاريع بتفاصيلها وصورها وتقنياتها وروابطها.
- تحميل السيرة الذاتية ونسخ البريد الإلكتروني بضغطة.
- خيار لتقليل الحركة، مع احترام إعداد تقليل الحركة في نظام التشغيل.
- تصميم متجاوب، مؤثرات صوتية محلية، وعناوين حماية HTTP.

## هل يستخدم الموقع API؟

الموقع نفسه لا يتصل بواجهة API خارجية ولا يجلب بيانات ديناميكية من خدمة خارجية. يستخدم `fetch` لتحميل ملفات صوتية محلية من `public/sounds/`.

مشروع **Advanced Weather Dashboard** المعروض في قسم المشاريع يستخدم Open-Meteo API لجلب بيانات الطقس وجودة الهواء؛ هذا التكامل جزء من المشروع المعروض، وليس من موقع البورتفوليو.

## المتطلبات

- Node.js 20.9 أو أحدث.
- npm.

## التشغيل المحلي

```bash
git clone <repository-url>
cd <repository-folder>
npm ci
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000).

## أوامر المشروع

| الأمر | الاستخدام |
|---|---|
| `npm run dev` | تشغيل خادم التطوير باستخدام Webpack |
| `npm run build` | إنشاء نسخة الإنتاج |
| `npm start` | تشغيل نسخة الإنتاج بعد البناء |
| `npm run lint` | فحص الملفات باستخدام ESLint |
| `npm test` | تشغيل الاختبارات |

لتجربة نسخة الإنتاج محلياً:

```bash
npm run build
npm start
```

## التقنيات

- Next.js 16 وReact 19 وTypeScript
- Three.js وReact Three Fiber وDrei
- Tailwind CSS 4
- Lenis للتمرير السلس
- Vitest وTesting Library للاختبارات

## تخصيص المحتوى

- **المشاريع والنبذة والروابط:** عدّل البيانات في مصفوفة `projects` ومحتوى الصفحة في `app/page.tsx`.
- **النصوص العربية والإنجليزية:** عدّل القاموس في `lib/i18n.ts`.
- **ألوان الثيمات:** عدّل متغيرات CSS في `app/globals.css` وتعريفات الثيم في `lib/seasons.ts`.
- **صور المشاريع:** أضف الملفات تحت `public/projects/` وحدّث مساراتها في بيانات المشروع.
- **السيرة الذاتية:** استبدل `public/mohamed-adel-cv.pdf`، مع إبقاء المسار متوافقاً مع الزر في الصفحة.

## النشر

يمكن نشر المشروع على Vercel أو أي منصة تدعم Next.js. يتضمن المستودع أيضاً `Dockerfile` لبناء وتشغيل حاوية:

```bash
docker build -t mohamed-adel-portfolio .
docker run -p 3000:3000 mohamed-adel-portfolio
```

## التواصل

- GitHub: [mhamad7dev](https://github.com/mhamad7dev)
- Instagram: [mhamad.adil.dev](https://www.instagram.com/mhamad.adil.dev/)
- Telegram: [Mhamad7Dev](https://t.me/Mhamad7Dev)
- Email: [mohamadinocraft12@gmail.com](mailto:mohamadinocraft12@gmail.com)
