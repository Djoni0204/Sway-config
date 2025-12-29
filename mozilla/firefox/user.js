// Firefox UI theme: 0=default, 1=light, 2=dark
user_pref("extensions.activeThemeID", "firefox-compact-dark@mozilla.org");
user_pref("browser.theme.toolbar-theme", 2);

// Prefer dark color scheme for websites (0=never, 1=always, 2=auto)
user_pref("layout.css.prefers-color-scheme.content-override", 1);

// Make built-in pages dark where supported
user_pref("browser.in-content.dark-mode", true);

