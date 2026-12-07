# مركز منصور للأسنان

```
npm install
npm run dev
```

## هيكل المشروع
```
src/
├─ config/site.js          بيانات الموقع: الاسم، رقم الواتساب، روابط النافبار، الـ routes
├─ data/services.js        قائمة الخدمات (عدّل/أضف هنا بس)
├─ data/results.js         بيانات صور مقارنة قبل وبعد (استبدل الصور التوضيحية بصور المركز)
├─ hooks/                  useInView · useScrolled · useScrollToHash
├─ styles/                 variables.css (الألوان والخطوط) · base.css
├─ components/
│  ├─ ui/                  مكونات عامة قابلة لإعادة الاستخدام:
│  │                       Button · Container · Section · SectionHeading · Reveal · TiltCard · Logo
│  └─ layout/              Layout · Navbar · Footer
├─ features/home/          كل ما يخص الصفحة الرئيسية
│  └─ components/          Hero · Tooth3D · ServicesSection · ServiceCard · AboutPreview · ContactCta
└─ pages/                  Home · About (فاضية) · Booking (فاضية)
```
- الهيرو: ثلاث صور سلايدر في `public/img/sl1.png`, `public/img/sl2.png`, و`public/img/sl3.png`. المسارات قابلة للتعديل داخل `src/features/home/components/Hero.jsx`.
- الاستيراد بـ `@/` معناه `src/` (مثال: `@/components/ui/Button.jsx`).
- صفحة المقارنات: `/results`. صور الحالات مصنفة حسب الخدمة، ولا تُنشر إلا بعد موافقة أصحابها. أسماء الصور موجودة في `public/img/README.md`.
- صفحة من نحن: `src/data/team.js` لتعديل مسارات وأسماء ووصف الدكاترة. الصورة الرئيسية الافتراضية `public/img/about-team.jpg`.
