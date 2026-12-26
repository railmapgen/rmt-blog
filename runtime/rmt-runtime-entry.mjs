/**
 * Browser runtime bridge integrating @railmapgen/rmg-runtime with the static Hexo blog.
 *
 * Design rationale:
 * - Loaded synchronously in <head> (without waiting for rmgRuntime.ready()) so language redirects,
 *   embedded UI hiding, colour mode, and header indentation apply before first paint (no FOUC).
 * - Embedded mode (!isStandaloneWindow()) delegates language, colour mode, and nav-menu indentation
 *   to Rail Map Toolkit via @railmapgen/rmg-runtime and hides the blog's standalone switchers.
 * - Standalone mode preserves the blog's language/theme switchers and never auto-redirects,
 *   keeping direct links and search-engine crawling intact.
 */
import rmgRuntime from '@railmapgen/rmg-runtime';

const RMT_TO_BLOG_LANG = {
    en: 'en-US',
    'zh-Hans': 'zh-CN',
    'zh-Hant': 'zh-HK',
    ja: 'ja-JP',
    ko: 'ko-KR',
    fr: 'fr-FR',
    es: 'es-ES',
    ru: 'ru-RU',
};

const mapRmtLanguage = rmtLang => {
    if (rmtLang && Object.prototype.hasOwnProperty.call(RMT_TO_BLOG_LANG, rmtLang)) {
        return RMT_TO_BLOG_LANG[rmtLang];
    }
    if (rmtLang === 'zh-CN') return 'zh-CN';
    if (rmtLang === 'zh-HK' || rmtLang === 'zh-TW') return 'zh-HK';
    return 'en-US';
};

const getSystemTheme = () => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
};

const resolveTheme = mode => {
    if (mode === 'dark') return 'dark';
    if (mode === 'light') return 'light';
    return getSystemTheme();
};

const injectDarkAntiFlickerStyle = () => {
    if (document.getElementById('anti-flicker-style')) return;
    const style = document.createElement('style');
    style.id = 'anti-flicker-style';
    style.innerHTML = `
        #page-wrapper[data-theme="dark"] {
          background-color: #0f172a;
          color: #f1f5f9;
        }
    `;
    document.head.appendChild(style);
};

const applyTheme = (theme, { removeAntiFlicker = false } = {}) => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;

    const pageWrapper = document.getElementById('page-wrapper');
    if (pageWrapper) {
        pageWrapper.setAttribute('data-theme', theme);
    }

    if (removeAntiFlicker) {
        const antiFlickerStyle = document.getElementById('anti-flicker-style');
        if (antiFlickerStyle) {
            antiFlickerStyle.remove();
        }
    }

    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', (theme === 'dark').toString());
    }
};

const resolveLanguageTarget = (rmtLang, i18nData) => {
    const targetBlogLang = mapRmtLanguage(rmtLang);
    if (!i18nData) {
        return { targetBlogLang, targetUrl: null };
    }
    const targetUrl = (i18nData.pages && i18nData.pages[targetBlogLang]) || (i18nData.homes && i18nData.homes[targetBlogLang]) || null;
    return { targetBlogLang, targetUrl };
};

const navigateToUrl = url => {
    if (!url) return false;
    const target = new URL(url, window.location.origin);
    if (target.pathname === window.location.pathname) {
        return false;
    }
    window.location.replace(target.href);
    return true;
};

const initEmbeddedMode = () => {
    document.documentElement.classList.add('rmt-embedded');

    const i18nData = window.__RMT_BLOG_I18N__;
    if (i18nData) {
        const { targetBlogLang, targetUrl } = resolveLanguageTarget(rmgRuntime.getLanguage(), i18nData);
        if (targetBlogLang !== i18nData.currentLang && navigateToUrl(targetUrl)) {
            return;
        }
    }

    let currentColourMode = rmgRuntime.getColourMode();
    const initialTheme = resolveTheme(currentColourMode);
    applyTheme(initialTheme);
    if (initialTheme === 'dark') {
        injectDarkAntiFlickerStyle();
    }

    rmgRuntime.injectUITools();

    rmgRuntime.onLanguageChange(newLang => {
        if (!i18nData) return;
        const { targetBlogLang, targetUrl } = resolveLanguageTarget(newLang, i18nData);
        if (targetBlogLang !== i18nData.currentLang) {
            navigateToUrl(targetUrl);
        }
    });

    rmgRuntime.onColourModeChange(newMode => {
        currentColourMode = newMode;
        applyTheme(resolveTheme(newMode), { removeAntiFlicker: true });
    });

    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', event => {
            if (currentColourMode === 'system') {
                applyTheme(event.matches ? 'dark' : 'light', { removeAntiFlicker: true });
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(resolveTheme(currentColourMode));
    });
};

const initStandaloneMode = () => {
    const getStandaloneInitialTheme = () => {
        const saved = localStorage.getItem('theme');
        if (saved === 'light' || saved === 'dark') {
            return saved;
        }
        return getSystemTheme();
    };

    const initialTheme = getStandaloneInitialTheme();
    applyTheme(initialTheme);
    if (initialTheme === 'dark') {
        injectDarkAntiFlickerStyle();
    }

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(document.documentElement.getAttribute('data-theme') || initialTheme);

        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme') || 'light';
                const nextTheme = current === 'light' ? 'dark' : 'light';
                localStorage.setItem('theme', nextTheme);
                applyTheme(nextTheme, { removeAntiFlicker: true });
            });
        }

        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener('change', event => {
                if (!localStorage.getItem('theme')) {
                    applyTheme(event.matches ? 'dark' : 'light', { removeAntiFlicker: true });
                }
            });
        }
    });
};

if (rmgRuntime.isStandaloneWindow()) {
    initStandaloneMode();
} else {
    initEmbeddedMode();
}
