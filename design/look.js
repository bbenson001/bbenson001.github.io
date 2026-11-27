// Mock-up only. Picks the look from ?look=meadow or ?look=lakeside and keeps it on the links
// between the two mock-up pages.
(function () {
  var looks = ['meadow', 'lakeside'];
  var look = new URLSearchParams(window.location.search).get('look');
  if (looks.indexOf(look) === -1) look = 'meadow';
  document.documentElement.setAttribute('data-look', look);
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-look-link]').forEach(function (link) {
      var name = link.getAttribute('data-look-link');
      link.setAttribute('aria-current', name === look ? 'true' : 'false');
    });
    document.querySelectorAll('a[data-keep-look]').forEach(function (link) {
      link.setAttribute('href', link.getAttribute('href').split('?')[0] + '?look=' + look);
    });
  });
})();
