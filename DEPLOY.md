# نشر موقع IMPACT360 (TEAM IMPACT)

## 1. ما هو المشروع؟

| | |
| --- | --- |
| الإطار | **Next.js 16** (App Router) + TypeScript + Tailwind CSS 4 |
| قاعدة البيانات | SQLite المدمجة في **Node 24**، فلا حاجة لخدمة قاعدة بيانات منفصلة |
| التخزين | قاعدة البيانات والصور والملفات في مجلد `DATA_DIR`، وعلى Railway تكون وحدة تخزين دائمة على `/data` |
| اللغات | العربية على `/...` والإنجليزية على `/en/...`، مع روابط hreflang بينهما |
| النشر | `Dockerfile` + `railway.json`، ويقرأ المنفذ من المتغير `PORT` |

الصفحات العامة: الرئيسية، من نحن، برامجنا (ولكل برنامج صفحة)، الأنشطة والفعاليات (ولكل نشاط صفحة)، التدريب والدورات، الشراكات، انضم إلينا، تواصل معنا.

ملفات البحث (SEO): `sitemap.xml` و`robots.txt` وصورة المشاركة `opengraph-image`، وكلها تُولَّد تلقائيًا.

---

## 2. متغيرات البيئة (Variables على Railway)

| المتغير | مطلوب؟ | القيمة |
| --- | --- | --- |
| `ADMIN_EMAIL` | **نعم** (قبل أول تشغيل) | بريد حساب المسؤول |
| `ADMIN_PASSWORD` | **نعم** (قبل أول تشغيل) | كلمة مرور قوية (12 حرفًا أو أكثر) |
| `SITE_URL` | مستحسن | `https://impact360.org` (هي القيمة الافتراضية أصلًا) |
| `GOOGLE_SITE_VERIFICATION` | اختياري | رمز التحقق من Google Search Console (انظر القسم 5) |
| `GA_MEASUREMENT_ID` | اختياري | معرّف Google Analytics 4 مثل `G-XXXXXXXXXX` |

> `DATA_DIR=/data` و`PORT` مضبوطان تلقائيًا، فلا تضفهما.

---

## 3. النشر على Railway

### أ) ارفع المشروع إلى GitHub
1. أنشئ مستودعًا **فارغًا** على https://github.com/new باسم مثل `impact360-website` (ويُفضّل Private).
2. شغّل الأوامر التالية في PowerShell داخل مجلد المشروع، واستبدل `USERNAME` باسم حسابك:

```powershell
cd "C:\Users\jorda\Documents\Codex\2026-10-19\npx-skills-add-heygen-com-hyperframes\team-impact-website"
```
```powershell
git add -A
```
```powershell
git commit -m "IMPACT360 website"
```
```powershell
git remote add origin https://github.com/USERNAME/impact360-website.git
```
```powershell
git push -u origin main
```

### ب) أنشئ الخدمة على Railway
1. https://railway.com ← **New Project** ← **Deploy from GitHub repo** ← اختر المستودع.
2. **وحدة تخزين (ضروري):** اضغط بزر الفأرة الأيمن على الخدمة ← **Attach volume** ← المسار **Mount path:** `/data`.
   > بدون هذه الخطوة تُحذف البيانات والصور عند كل تحديث.
3. **Variables:** أضف `ADMIN_EMAIL` و`ADMIN_PASSWORD` و`SITE_URL` (من الجدول أعلاه).
4. **Redeploy** مرة واحدة بعد إضافة وحدة التخزين والمتغيرات.
5. **Settings ← Networking ← Generate Domain** للحصول على رابط تجريبي مثل `xxx.up.railway.app`، وتحقق من أن الموقع يعمل.

### ج) أول دخول
افتح `/admin` وسجّل الدخول بـ `ADMIN_EMAIL` و`ADMIN_PASSWORD`، ثم:
- **محتوى الموقع:** الشعار، والبريد، والهاتف، والعنوان، ورقم **واتساب** (بعد إدخاله يظهر الزر العائم تلقائيًا)، وروابط التواصل الاجتماعي.
- **معرض الصور:** صور الفريق الحقيقية.
- **الأنشطة، التدريب، الشركاء، البرامج:** استبدل المحتوى المؤقت (الموسوم بـ «نموذج»).

---

## 4. ربط النطاق impact360.org

> شراء النطاق يتم منك مباشرة عند مزوّد نطاقات (مثل Namecheap أو GoDaddy أو Cloudflare). لم يُشترَ أي شيء نيابةً عنك.

1. في Railway: الخدمة ← **Settings ← Networking ← Custom Domain** ← اكتب `impact360.org` ← **Add**.
2. يعطيك Railway سجلات DNS (عادةً **CNAME** وأحيانًا سجل **TXT** للتحقق). انسخها كما هي.
3. عند مزوّد النطاق ← **DNS settings** ← أضف السجلات:
   - للنطاق الرئيسي `impact360.org` (الـ Host يكون `@`): استخدم **CNAME** (أو ALIAS/ANAME/CNAME flattening إذا كان المزوّد يتطلب ذلك للنطاق الرئيسي) بالقيمة التي أعطاك إياها Railway.
   - كرّر الخطوة 1 لـ `www.impact360.org`، وأضف له سجل CNAME أيضًا.
4. انتظر انتشار DNS (من دقائق إلى 48 ساعة). يصدر Railway شهادة **HTTPS** تلقائيًا.
5. تأكد أن المتغير `SITE_URL=https://impact360.org`، ثم **Redeploy**.

---

## 5. إضافة الموقع إلى Google Search Console

> الموقع **غير مفهرس في Google بعد**. الفهرسة تتم بعد النشر والتحقق، وقد تستغرق أيامًا إلى أسابيع.

1. افتح https://search.google.com/search-console وسجّل الدخول بحساب Google.
2. **Add property**، وهناك طريقتان:
   - **Domain** (مستحسن): أدخل `impact360.org`، وأضف سجل **TXT** الذي يعطيك إياه Google في إعدادات DNS عند مزوّد النطاق.
   - **URL prefix**: أدخل `https://impact360.org`، واختر طريقة **HTML tag**، وانسخ قيمة `content` فقط (مثل `abc123...`) وضعها في المتغير `GOOGLE_SITE_VERIFICATION` على Railway، ثم Redeploy.
3. اضغط **Verify**.
4. من **Sitemaps** أضف: `sitemap.xml`
5. من **URL Inspection** افحص الصفحة الرئيسية واضغط **Request indexing**. كرّر ذلك لصفحة `/en`.

### Google Analytics (اختياري)
أنشئ خاصية GA4 على https://analytics.google.com ← Data stream للموقع ← انسخ **Measurement ID** (`G-...`) إلى المتغير `GA_MEASUREMENT_ID` ← Redeploy.

---

## 6. التحديثات لاحقًا
بعد أي تعديل على الكود نفّذ: `git add -A` ثم `git commit -m "..."` ثم `git push`، وسيعيد Railway النشر تلقائيًا. البيانات والصور في `/data` تبقى كما هي.

## 7. التكلفة
Railway يقدّم فترة تجريبية، ثم خطة Hobby بحوالي 5 دولارات شهريًا. النطاق يُدفع سنويًا لمزوّد النطاق. لم يُنشأ أي اشتراك مدفوع نيابةً عنك.
