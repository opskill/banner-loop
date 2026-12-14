const video = document.querySelector('video');
const field = document.getElementById('copy');
const caption = document.getElementById('headline');
const zone = document.getElementById('zone');
const play = document.getElementById('play');
const scenes = [...document.querySelectorAll('.strip button')];
const base = 'https://banner-loop-demo.vercel.app/videos/';
const files = 'https://github.com/opskill/banner-loop/releases/download/v0.2.0/';
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

function syncPlay() {
  play.setAttribute('aria-label', video.paused ? play.dataset.play : play.dataset.pause);
  play.querySelector('path').setAttribute('d', video.paused ? 'M4 1L16 8 4 15Z' : 'M3 1H7V15H3ZM10 1H14V15H10Z');
}
function run() {
  if (!paused) video.play().catch(syncPlay);
}
video.addEventListener('play', syncPlay);
video.addEventListener('pause', syncPlay);
video.addEventListener('error', () => {
  document.getElementById('fallback').hidden = false;
  syncPlay();
});
play.onclick = () => {
  paused = !video.paused;
  if (paused) video.pause();
  else run();
};
function choose(scene) {
  document.getElementById('fallback').hidden = true;
  scenes.forEach(b => b.setAttribute('aria-pressed', String(b === scene)));
  const key = scene.dataset.key;
  video.poster = scene.querySelector('img').src;
  video.src = base + key + '_1920x540.mp4';
  document.querySelector('figcaption').textContent = key.slice(0,2) + ' / ' + scene.textContent.trim();
  document.querySelectorAll('[data-size]').forEach(a => {
    a.href = files + key + '_' + a.dataset.size + '.mp4';
  });
  run();
}
scenes.forEach(b => b.onclick = () => choose(b));
field.oninput = () => { caption.textContent = field.value; };
zone.onchange = () => video.parentElement.toggleAttribute('data-zone', zone.checked);
field.oninput();
zone.onchange();
syncPlay();
if (!paused) choose(scenes[0]);
else video.src = base + scenes[0].dataset.key + '_1920x540.mp4';
