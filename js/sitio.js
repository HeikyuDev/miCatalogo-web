// Large play button over each poster, and chapters that jump inside the walkthrough.
// Without this script the native controls and the chapter links still work.
document.querySelectorAll('[data-video]').forEach((caja) => {
  const video = caja.querySelector('video');
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'reproducir';
  boton.setAttribute('aria-label', caja.dataset.video + '. ' + video.getAttribute('aria-label'));
  boton.innerHTML = '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>' + caja.dataset.video + '</span>';
  video.controls = false;
  caja.append(boton);
  const empezar = () => { video.controls = true; boton.remove(); };
  boton.addEventListener('click', () => { empezar(); video.play().catch(() => {}); video.focus(); });
  video.addEventListener('play', () => {
    empezar();
    document.querySelectorAll('video').forEach((otro) => { if (otro !== video) otro.pause(); });
  });
});

const recorrido = document.getElementById('video-recorrido');
if (recorrido) {
  const capitulos = [...document.querySelectorAll('[data-seg]')];
  let destino = null;
  capitulos.forEach((enlace) => enlace.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    destino = Number(enlace.dataset.seg);
    if (recorrido.readyState > 0) recorrido.currentTime = destino;
    recorrido.play().catch(() => {});
    if (recorrido.getBoundingClientRect().top < 64) recorrido.scrollIntoView({ block: 'center' });
  }));
  recorrido.addEventListener('loadedmetadata', () => { if (destino !== null) recorrido.currentTime = destino; });
  recorrido.addEventListener('timeupdate', () => {
    const actual = capitulos.filter((c) => Number(c.dataset.seg) <= recorrido.currentTime + 0.3).pop();
    capitulos.forEach((c) => { if (c === actual) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current'); });
  });
}
