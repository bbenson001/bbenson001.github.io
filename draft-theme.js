// Draft only. Sets the theme before the page paints, so a director who picked Lake or Plain on
// the style guide does not see each page flash in the default theme first.
// ?theme=lake shows one page in a theme (used for the review screenshots).
// This file is not part of live builds: the build removes it (scripts/lib/astro-integration.mjs).
(function () {
  var root = document.documentElement;
  var themes = ['roof', 'lake', 'plain'];
  var theme = new URLSearchParams(window.location.search).get('theme');
  if (themes.indexOf(theme) === -1) {
    try {
      theme = window.localStorage.getItem('hf-draft-theme');
    } catch (error) {
      theme = null;
    }
  }
  if (themes.indexOf(theme) !== -1) root.setAttribute('data-theme', theme);
})();
