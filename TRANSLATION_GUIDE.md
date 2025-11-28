# How to Add Language Translation to Other Pages

## Steps to Add Translation to Any Page:

### 1. Update the HTML tag:
Replace:
```html
<html lang="en" class="scroll-smooth">
```
With:
```html
<html lang="ar" dir="rtl" class="scroll-smooth">
```

### 2. Add scripts in the <head> section (after Material Icons):
```html
<script src="js/translations.js"></script>
<script src="js/lang-switcher.js"></script>
```

### 3. Add Language Switcher to Navigation:
Insert this code in the navigation bar (before the phone number or admin button):
```html
<!-- Language Switcher -->
<div class="lang-switcher">
    <button onclick="toggleLangMenu()" class="flex items-center gap-1 px-3 py-2 rounded-full bg-purple-100 text-purple-700 hover:bg-purple-200 transition font-medium text-sm">
        <span class="material-icons text-lg">language</span>
        <span id="currentLang">عربي</span>
    </button>
    <div id="langDropdown" class="lang-dropdown">
        <div class="lang-option active" onclick="changeLang('ar', 'عربي')">
            <span>🇸🇦</span>
            <span>عربي</span>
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

### 4. Add data-i18n attributes to translatable text:
For any text that needs translation, add the data-i18n attribute:
```html
<h1 data-i18n="hero.title">Dr. Ahmed Gourine</h1>
<a href="#" data-i18n="nav.home">Home</a>
```

### 5. For phone numbers (to prevent breaking in Arabic):
```html
<span data-i18n="hero.emergency">طوارئ</span>: <span style="direction: ltr; display: inline-block;">0669 73 17 44</span>
```

## Translation Keys Available:

See `js/translations.js` for all available keys.

### Navigation:
- nav.home
- nav.services  
- nav.blog
- nav.location
- nav.emergency
- nav.admin

### Blog Page:
- blog.title
- blog.subtitle
- blog.read.more
- blog.back

### Appointment Page:
- appt.title
- appt.subtitle
- appt.step1, appt.step2, appt.step3, appt.step4
- appt.your.name
- appt.email
- appt.phone
- appt.pet.name
- appt.pet.type
- appt.pet.age
- appt.pet.breed
- appt.reason
- appt.next
- appt.previous
- appt.submit

And many more...

## Pages That Need Translation:
- ✅ index.html (DONE)
- ⚠️ blog.html (Partially done - needs content)
- ⚠️ appointment.html (Needs updating)
- ❌ about.html (If exists)
- ❌ services.html (If exists)  
- ❌ contact.html (If exists)

## Quick Fix Applied:
- Phone number display issue FIXED - numbers now display correctly in LTR within RTL text
- Translation system created and working on index.html
