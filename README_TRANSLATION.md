# Complete Website Translation Guide

## ✅ What Has Been Fully Translated:

### 1. index.html - ✅ COMPLETE
- All navigation, content, and footer
- Arabic, French, English
- Phone numbers fixed

### 2. blog.html - ✅ PARTIAL (Navigation + Hero)
- Navigation fully translated
- Hero section translated
- Blog posts need individual translation (ongoing)

### 3. Translation Files Created:
- **js/translations.js** - Contains all translations
- **js/lang-switcher.js** - Language switching logic

---

## 📋 To Complete Remaining Pages:

### Pages Status:
- ✅ **index.html** - DONE
- 🔄 **blog.html** - Navigation done, content partially done
- ⏳ **appointment.html** - Needs translation
- ⏳ **about.html** - Needs translation (if exists)
- ⏳ **services.html** - Needs translation (if exists)
- ⏳ **contact.html** - Needs translation (if exists)

---

## 🔧 Quick Translation Template:

For any page, follow these steps:

### 1. Update HTML tag:
```html
<html lang="ar" dir="rtl" class="scroll-smooth">
```

### 2. Add scripts in <head>:
```html
<script src="js/translations.js"></script>
<script src="js/lang-switcher.js"></script>
```

### 3. Add Language Switcher to Navigation (copy from index.html):
```html
<!-- Language Switcher -->
<div class="lang-switcher">
    <button onclick="toggleLangMenu()" class="flex items-center gap-1 px-3 py-2 rounded-full bg-purple-100 text-purple-700 hover:bg-purple-200 transition font-medium text-sm">
        <span class="material-icons text-lg">language</span>
        <span id="currentLang">عربية</span>
    </button>
    <div id="langDropdown" class="lang-dropdown">
        <div class="lang-option active" onclick="changeLang('ar', 'عربية')">
            <span>🇸🇦</span>
            <span>عربية</span>
        </div>
        <div class="lang-option" onclick="changeLang('fr', 'Français')">
            <span>🇫🇷</span>
            <span>Français</span>
        </div>
        <div class="lang-option" onclick="changeLang('en', 'English')">
            <span>🇬🇧</span>
            <span>English</span>
        </div>
    </div>
</div>
```

### 4. Navigation Links (All Pages):
```html
<a href="index.html" data-i18n="nav.home">الرئيسية</a>
<a href="index.html#services" data-i18n="nav.services">الخدمات</a>
<a href="blog.html" data-i18n="nav.blog">المدونة</a>
<a href="index.html#location" data-i18n="nav.location">الموقع</a>
<span data-i18n="nav.admin">المسؤول</span>
```

### 5. Phone Numbers (All Pages):
```html
<!-- Header/Navigation -->
<span dir="ltr">0669731744</span>

<!-- With Label -->
<span data-i18n="hero.emergency">طوارئ</span>:&nbsp;<span dir="ltr">0669731744</span>
```

---

## 📝 Available Translation Keys:

### Navigation:
```
nav.home, nav.services, nav.blog, nav.location, nav.admin, nav.emergency
```

### Hero/Common:
```
hero.title, hero.subtitle, hero.description, hero.book, hero.emergency
```

### Services:
```
services.title, services.subtitle
service.consultation, service.vaccination, service.surgery, service.emergency
pets.dogs, pets.cats, pets.rabbits, pets.cows, pets.sheep
```

### Location:
```
location.title, location.subtitle, location.hours
location.mon-thu, location.friday, location.sat-sun, location.closed
location.emergency.label, location.view.map
```

### Blog:
```
blog.title, blog.subtitle, blog.read.more, blog.back, blog.minread
blog.category.prevention, blog.category.nutrition, blog.category.health
blog.post1.title, blog.post1.excerpt, blog.post1.content
blog.post2.title, blog.post2.excerpt, blog.post2.content
blog.post3.title, blog.post3.excerpt, blog.post3.content
```

### Appointment:
```
appt.title, appt.subtitle
appt.step1, appt.step2, appt.step3, appt.step4
appt.your.name, appt.email, appt.phone
appt.pet.name, appt.pet.type, appt.pet.age, appt.pet.breed
appt.reason, appt.date, appt.time
appt.select.date, appt.select.time
appt.next, appt.previous, appt.submit, appt.success
```

### Footer:
```
footer.surgeon, footer.links, footer.hours.label
footer.hours.weekdays, footer.hours.friday, footer.copyright
```

---

## 🎯 Complete Example (Any Text Element):

### Before:
```html
<h1>Book Your Appointment</h1>
```

### After:
```html
<h1 data-i18n="appt.title">احجز موعد</h1>
```

The text inside the tag is the **default Arabic text**. When user switches language, it will change automatically.

---

## ⚡ Quick Copy-Paste Templates:

### For Headings:
```html
<h1 data-i18n="key.name">النص العربي الافتراضي</h1>
```

### For Buttons:
```html
<button data-i18n="key.name">النص العربي</button>
```

### For Links:
```html
<a href="#" data-i18n="key.name">النص العربي</a>
```

### For Paragraphs:
```html
<p data-i18n="key.name">النص العربي الافتراضي</p>
```

### For Spans:
```html
<span data-i18n="key.name">النص العربي</span>
```

---

## 📌 Important Notes:

1. **Phone Numbers:** Always use `dir="ltr"` and no spaces in header: `0669731744`
2. **Default Language:** All pages default to Arabic (ar, RTL)
3. **Language Button:** Shows "عربية" (not "عربي")
4. **Persistence:** Language choice saved in browser localStorage
5. **All Translations:** Already in `js/translations.js` - just add data-i18n attributes

---

## ✅ Testing Checklist:

For each page you translate:
- [ ] HTML tag has `lang="ar" dir="rtl"`
- [ ] Scripts loaded (translations.js + lang-switcher.js)
- [ ] Language switcher button added to navigation
- [ ] All navigation links have data-i18n
- [ ] Phone numbers use `dir="ltr"`
- [ ] All text content has data-i18n attributes
- [ ] Test switching between 3 languages
- [ ] Verify RTL/LTR works correctly

---

## 🚀 Current Progress:

- ✅ Translation system fully functional
- ✅ Phone numbers display correctly
- ✅ index.html 100% translated
- ✅ blog.html navigation translated
- 🔄 blog.html content in progress
- ⏳ Other pages pending

**You can now translate any page by adding `data-i18n` attributes!**

All translation keys are already in `js/translations.js` - just reference them with `data-i18n="key.name"`.
