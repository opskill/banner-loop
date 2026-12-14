const video = document.querySelector('video');
const field = document.getElementById('copy');
const caption = document.getElementById('headline');
const zone = document.getElementById('zone');
const play = document.getElementById('play');
const scenes = [...document.querySelectorAll('.strip button')];
const promptText = document.getElementById('chat-prompt');
const copyPrompt = document.getElementById('copy-prompt');
const feedback = document.getElementById('copy-feedback');
const korean = document.documentElement.lang === 'ko';
const base = 'https://banner-loop-demo.vercel.app/videos/';
const files = 'https://github.com/opskill/banner-loop/releases/download/v0.2.0/';
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

function updatePrompt() {
  const scene = scenes.find(b => b.getAttribute('aria-pressed') === 'true');
  const name = scene.textContent.trim();
  const filename = scene.dataset.key + '_1920x540.mp4';
  const title = JSON.stringify(field.value.trim());
  const poster = scene.querySelector('img').src;
  promptText.value = korean
    ? `웹사이트 첫 화면에 banner-loop의 ‘${name}’ 영상을 배경으로 넣는 HTML, CSS, JavaScript 예제를 만들어 줘.
영상 파일은 HTML과 같은 폴더에 있고 파일명은 ${filename}이야. 제목으로 ${title} 문구를 가운데에 HTML 텍스트로 넣고 비어 있으면 생략해 줘.
영상은 32:9 비율이고 5초 길이야. 음소거 반복 재생, 일시 정지 버튼, 모바일 화면 잘림과 글자 대비를 고려해 줘. 동작 줄이기를 켠 사용자는 포스터만 보게 해 줘.
포스터 이미지: ${poster}`
    : `Build a responsive website hero in HTML, CSS and JavaScript using the “${name}” background from banner-loop.
The file ${filename} is next to the HTML. Centre the headline ${title} as editable HTML text. Omit it if empty.
The video is a five-second 32:9 loop. Include muted inline playback, a pause button, mobile cropping and readable contrast. Show only the poster when reduced motion is preferred.
Poster image: ${poster}`;
  feedback.textContent = '';
}
copyPrompt.onclick = async () => {
  const text = promptText.value;
  try {
    await navigator.clipboard.writeText(text);
    if (promptText.value === text) feedback.textContent = korean ? '복사했습니다.' : 'Copied.';
  } catch {
    promptText.closest('details').open = true;
    promptText.select();
    feedback.textContent = korean ? '선택한 요청문을 직접 복사하세요.' : 'Copy the selected prompt manually.';
  }
};

document.querySelectorAll('#install pre[data-for]').forEach(block => {
  const heading = document.getElementById(block.dataset.for);
  const button = document.createElement('button');
  const label = korean ? '설치 명령 복사' : 'Copy commands';
  button.type = 'button';
  button.className = 'copy-command';
  button.textContent = label;
  button.setAttribute('aria-label', heading.textContent + ' ' + label);
  button.setAttribute('aria-live', 'polite');
  heading.append(button);
  let timer;
  button.onclick = async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(block.textContent);
      button.textContent = korean ? '복사했습니다.' : 'Copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = korean ? '직접 복사하세요.' : 'Copy selection';
    }
    timer = setTimeout(() => { button.textContent = label; }, 2500);
  };
});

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
  updatePrompt();
  run();
}
scenes.forEach(b => b.onclick = () => choose(b));
field.oninput = () => { caption.textContent = field.value; updatePrompt(); };
zone.onchange = () => video.parentElement.toggleAttribute('data-zone', zone.checked);
field.oninput();
zone.onchange();
syncPlay();
if (!paused) choose(scenes[0]);
else video.src = base + scenes[0].dataset.key + '_1920x540.mp4';
