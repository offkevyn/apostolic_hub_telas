(function () {
  var z = document.getElementById('zoom');
  if (!z) return;
  var img = z.querySelector('img');
  function fecha() { z.hidden = true; img.removeAttribute('src'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.zoomavel');
    if (a) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      img.src = a.getAttribute('href');
      var i = a.querySelector('img');
      img.alt = i ? i.alt : '';
      z.hidden = false; z.scrollTop = 0; document.body.style.overflow = 'hidden';
      z.querySelector('button').focus();
      return;
    }
    if (!z.hidden && (e.target === z || e.target === img || e.target.closest('#zoom button'))) fecha();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !z.hidden) fecha(); });
})();
