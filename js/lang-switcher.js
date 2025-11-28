// Language Switcher Component - Add this to any page
function createLangSwitcher() {
    return `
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
    `;
}

// CSS for language switcher
const langSwitcherCSS = `
    .lang-switcher {
        position: relative;
    }
    .lang-dropdown {
        display: none;
        position: absolute;
        top: 100%;
        right: 0;
        background: white;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        margin-top: 8px;
        min-width: 140px;
        z-index: 100;
    }
    .lang-dropdown.active {
        display: block;
    }
    .lang-option {
        padding: 10px 16px;
        cursor: pointer;
        transition: all 0.2s;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    .lang-option:hover {
        background: #f3f4f6;
    }
    .lang-option:first-child {
        border-radius: 12px 12px 0 0;
    }
    .lang-option:last-child {
        border-radius: 0 0 12px 12px;
    }
    .lang-option.active {
        background: #667eea;
        color: white;
    }
`;

function toggleLangMenu() {
    const dropdown = document.getElementById('langDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

function changeLang(langCode, langName) {
    const html = document.documentElement;
    const currentLangEl = document.getElementById('currentLang');
    
    // Update language
    html.setAttribute('lang', langCode);
    if (currentLangEl) {
        currentLangEl.textContent = langName;
    }
    
    // Update direction for RTL/LTR
    if (langCode === 'ar') {
        html.setAttribute('dir', 'rtl');
    } else {
        html.setAttribute('dir', 'ltr');
    }
    
    // Update all content
    if (typeof updatePageContent === 'function') {
        updatePageContent(langCode);
    }
    
    // Update active state in dropdown
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
    });
    if (event && event.target) {
        event.target.closest('.lang-option').classList.add('active');
    }
    
    // Save preference
    localStorage.setItem('selectedLang', langCode);
    localStorage.setItem('selectedLangName', langName);
    
    // Close dropdown
    const dropdown = document.getElementById('langDropdown');
    if (dropdown) {
        dropdown.classList.remove('active');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const langSwitcher = document.querySelector('.lang-switcher');
    const dropdown = document.getElementById('langDropdown');
    
    if (langSwitcher && dropdown && !langSwitcher.contains(event.target)) {
        dropdown.classList.remove('active');
    }
});

// Load saved language preference on page load
window.addEventListener('DOMContentLoaded', function() {
    // Add CSS
    const style = document.createElement('style');
    style.textContent = langSwitcherCSS;
    document.head.appendChild(style);
    
    const savedLang = localStorage.getItem('selectedLang') || 'ar';
    const savedLangName = localStorage.getItem('selectedLangName') || 'عربية';
    
    const html = document.documentElement;
    const currentLangEl = document.getElementById('currentLang');
    
    html.setAttribute('lang', savedLang);
    if (currentLangEl) {
        currentLangEl.textContent = savedLangName;
    }
    
    // Update direction for RTL/LTR
    if (savedLang === 'ar') {
        html.setAttribute('dir', 'rtl');
    } else {
        html.setAttribute('dir', 'ltr');
    }
    
    // Update all content with saved language
    if (typeof updatePageContent === 'function') {
        updatePageContent(savedLang);
    }
    
    // Update active state
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        const optionText = option.textContent.trim();
        if (optionText.includes(savedLangName)) {
            option.classList.add('active');
        }
    });
});
