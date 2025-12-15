// i18n Configuration
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'ar';
        this.translations = {};
    }

    async init() {
        // Set initial direction
        this.setDirection(this.currentLang);
        
        // Load translations
        await this.loadTranslations(this.currentLang);
        
        // Apply translations
        this.applyTranslations();
        this.setupLanguageSwitcher();
    }

    async loadTranslations(lang) {
        try {
            const response = await fetch(`js/lang/${lang}.json`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.translations = await response.json();
        } catch (error) {
            // Fallback: try with absolute path
            try {
                const fallbackResponse = await fetch(`./js/lang/${lang}.json`);
                if (fallbackResponse.ok) {
                    this.translations = await fallbackResponse.json();
                }
            } catch (fallbackError) {
                // Failed to load translations
            }
        }
    }

    async changeLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        
        // Set direction
        this.setDirection(lang);
        
        // Load new translations
        await this.loadTranslations(lang);
        
        // Apply translations
        this.applyTranslations();
        
        // Update active language indicator
        this.updateLanguageIndicator(lang);
    }

    setDirection(lang) {
        const html = document.documentElement;
        if (lang === 'ar') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'en');
        }
    }

    applyTranslations() {
        // Get all elements with data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (!key) return;
            
            const translation = this.getTranslation(key);
            
            if (!translation) {
                return;
            }
            
            try {
                // For img alt attribute
                if (element.tagName === 'IMG') {
                    element.setAttribute('alt', translation);
                    return;
                }
                
                // For button/input with aria-label
                if (element.hasAttribute('aria-label')) {
                    element.setAttribute('aria-label', translation);
                }
                
                // For title tag
                if (element.tagName === 'TITLE') {
                    element.textContent = translation;
                    return;
                }
                
                // For buttons and links with icons - find span to update
                if (element.classList.contains('nav-link') || 
                    element.classList.contains('btn-download') || 
                    element.classList.contains('btn-download-hero') || 
                    element.classList.contains('btn-learn-more') ||
                    element.classList.contains('dropdown-toggle')) {
                    
                    // Try to find the text span (not lang-badge or icon)
                    const spans = element.querySelectorAll('span:not(.lang-badge):not(.lang-code-display)');
                    if (spans.length > 0) {
                        // Update the last span (usually the text)
                        spans[spans.length - 1].textContent = translation;
                        return;
                    }
                    
                    // If no span, check if element has text content with icon
                    const icon = element.querySelector('i');
                    if (icon && element.textContent.trim()) {
                        // Preserve icon and update text
                        const iconHTML = icon.outerHTML;
                        element.innerHTML = iconHTML + ' ' + translation;
                        return;
                    }
                    
                    // Fallback: update directly
                    element.textContent = translation;
                    return;
                }
                
                // For span elements in dropdown
                if (element.tagName === 'SPAN') {
                    element.textContent = translation;
                    return;
                }
                
                // For other elements (headings, paragraphs, divs, etc.)
                element.textContent = translation;
                
            } catch (error) {
                // Silent error handling
            }
        });
    }

    getTranslation(key) {
        const keys = key.split('.');
        let value = this.translations;
        
        for (const k of keys) {
            if (value && typeof value === 'object') {
                value = value[k];
            } else {
                return null;
            }
        }
        
        return value;
    }

    setupLanguageSwitcher() {
        const langOptions = document.querySelectorAll('.lang-option');
        
        langOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = option.getAttribute('data-lang');
                this.changeLanguage(lang);
            });
        });
        
        // Update initial active language
        this.updateLanguageIndicator(this.currentLang);
    }

    updateLanguageIndicator(activeLang) {
        const langOptions = document.querySelectorAll('.lang-option');
        const langDisplay = document.querySelector('[data-i18n="nav.language"]');
        
        langOptions.forEach(option => {
            const checkIcon = option.querySelector('.check-icon');
            if (option.getAttribute('data-lang') === activeLang) {
                checkIcon.classList.remove('d-none');
            } else {
                checkIcon.classList.add('d-none');
            }
        });
        
        // Update language display text
        if (langDisplay) {
            const translation = this.getTranslation('nav.language');
            if (translation) {
                const span = langDisplay.querySelector('span');
                if (span) {
                    span.textContent = translation;
                } else {
                    langDisplay.textContent = translation;
                }
            }
        }
    }
}

// Initialize i18n when DOM is loaded
function initI18n() {
    if (!window.i18n) {
        window.i18n = new I18n();
        window.i18n.init();
    }
}

// Try to initialize immediately if DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
} else {
    // DOM is already ready
    initI18n();
}

// Also try after a short delay to catch any late-loading elements
setTimeout(initI18n, 500);
