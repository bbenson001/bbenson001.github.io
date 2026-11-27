// Written by the build (scripts/lib/season.mjs). Do not edit by hand.
// Sets the look for today: Lakeside in the winter months, Meadow in the others.
(function () {
  function lookForMonth(month, winterMonths) {
    return winterMonths.indexOf(month) === -1 ? 'meadow' : 'lakeside';
  }
  var root = document.documentElement;
  var months = root.getAttribute('data-winter-months');
  if (months === null) return;
  var winter = months === '' ? [] : months.split(',').map(Number);
  var look = lookForMonth(new Date().getMonth() + 1, winter);
  root.setAttribute('data-theme', look);
  if (root.hasAttribute('data-default-theme')) root.setAttribute('data-default-theme', look);
})();
