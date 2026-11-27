// Draft only. Sets the look before the page paints, so a director who picked the other look
// on the style guide does not see each page flash in today's look first.
// ?theme=lakeside shows one page in a look (used for the review screenshots).
// It runs after /season.js, so a look picked here wins over the season.
// This file is not part of live builds: the build removes it (scripts/lib/astro-integration.mjs).
(function () {
  var root = document.documentElement;
  var themes = ['meadow', 'lakeside'];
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
