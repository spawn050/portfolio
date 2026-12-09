/**
 * Theme Manager: handles the design variant (a / b / c) and the light/dark mode, with persistence.
 * Colour tokens live in themes.js; fonts and other styling live in styles/variant-*.css.
 *
 * Variant is picked from ?variant=a|b|c, then localStorage, then the default 'a'.
 * Exposes window.ThemeManager so variant-switcher.js can change the variant live.
 */
(function () {
  var html = document.documentElement;
  var modeToggle = document.getElementById('mode-toggle');

  var DEFAULT_VARIANT = 'a';
  var currentVariant = DEFAULT_VARIANT;
  var currentMode = 'light';

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  function findTheme(id) {
    return window.THEMES.find(function (t) { return t.id === id; });
  }

  function apply() {
    var theme = findTheme(currentVariant);
    if (!theme) return;

    var vars = theme[currentMode];
    if (!vars) return;

    Object.keys(vars).forEach(function (key) {
      html.style.setProperty(key, vars[key]);
    });

    html.setAttribute('data-variant', currentVariant);
    html.setAttribute('data-mode', currentMode);

    var themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', vars['--bg']);

    // Sync mode toggle icon state
    if (modeToggle) {
      modeToggle.classList.toggle('is-dark', currentMode === 'dark');
      modeToggle.setAttribute('aria-label', currentMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function toggleMode() {
    currentMode = currentMode === 'light' ? 'dark' : 'light';
    apply();
    storageSet('mode', currentMode);
  }

  function setVariant(id) {
    if (!findTheme(id)) return;
    currentVariant = id;
    apply();
    storageSet('variant', id);
  }

  function init() {
    var fromQuery = new URLSearchParams(window.location.search).get('variant');
    var fromStorage = storageGet('variant');
    if (fromQuery && findTheme(fromQuery)) {
      currentVariant = fromQuery;
      storageSet('variant', fromQuery);
    } else if (fromStorage && findTheme(fromStorage)) {
      currentVariant = fromStorage;
    }

    var savedMode = storageGet('mode');
    if (savedMode === 'light' || savedMode === 'dark') {
      currentMode = savedMode;
    } else {
      // No saved preference, respect system dark mode
      currentMode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    apply();

    if (modeToggle) {
      modeToggle.addEventListener('click', toggleMode);
    }

    // Listen for system changes only if user hasn't manually set a mode preference
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      if (!storageGet('mode')) {
        currentMode = e.matches ? 'dark' : 'light';
        apply();
      }
    });
  }

  window.ThemeManager = {
    setVariant: setVariant,
    getVariant: function () { return currentVariant; }
  };

  init();
})();
