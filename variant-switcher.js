/**
 * TEMPORARY design-comparison widget. Delete this file (and its <script> tag in index.html)
 * once a variant is chosen.
 *
 * Adds a small floating A / B / C picker so variants can be flipped live in the browser.
 */
(function () {
  if (!window.ThemeManager || !window.THEMES) return;

  var box = document.createElement('div');
  box.className = 'variant-switcher';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', 'Design variant (temporary)');

  var label = document.createElement('span');
  label.className = 'variant-switcher-label';
  label.textContent = 'Design';
  box.appendChild(label);

  var buttons = window.THEMES.map(function (theme) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = theme.id.toUpperCase();
    btn.title = theme.name;
    btn.setAttribute('aria-label', 'Variant ' + theme.id.toUpperCase() + ': ' + theme.name);
    btn.addEventListener('click', function () {
      window.ThemeManager.setVariant(theme.id);
      sync();
    });
    box.appendChild(btn);
    return { id: theme.id, el: btn };
  });

  function sync() {
    var current = window.ThemeManager.getVariant();
    buttons.forEach(function (b) {
      b.el.setAttribute('aria-pressed', String(b.id === current));
    });
  }

  document.body.appendChild(box);
  sync();
})();
