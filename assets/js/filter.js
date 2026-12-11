// Research-theme filter on the Pioneers page.
(function () {
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('.card');
  var shown = document.getElementById('shown');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var theme = chip.getAttribute('data-theme');
      var count = 0;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      cards.forEach(function (card) {
        var match = theme === '' || card.getAttribute('data-theme') === theme;
        card.hidden = !match;
        if (match) count++;
      });
      if (shown) shown.textContent = count;
    });
  });
})();
