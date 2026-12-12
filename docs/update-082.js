const keyboard = document.querySelector('.keyboard');
const keys = [...keyboard.querySelectorAll('.key')];
const effects = new Map();

function pulse(key) {
  clearTimeout(effects.get(key));
  key.classList.add('lit');
  effects.set(key, setTimeout(() => {
    key.classList.remove('lit');
    effects.delete(key);
  }, 130));
}

keys.forEach(key => key.addEventListener('click', () => pulse(key)));
document.addEventListener('keydown', event => {
  if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || !/^[123]$/.test(event.key)) return;
  if (event.target.closest('input, textarea, select, [contenteditable]')) return;
  pulse(keys[Number(event.key) - 1]);
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const exampleVideos = [...document.querySelectorAll('.example-video')];
const clips = {
  timeline: {
    asset: 'workspace-timeline',
    label: 'Forma animation timeline and assembly poses',
    caption: 'Scrub an assembly and adjust the timing of its keyframes.',
  },
  sketch: {
    asset: 'workspace-sketch',
    label: 'Forma Sketcher showing a keycap profile',
    caption: 'Review a profile’s dimensions, selected edges, and geometric constraints.',
  },
  themes: {
    asset: 'workspace-themes',
    label: 'Forma workspace in Deep Void, Orbital Light, and Solar Storm',
    caption: 'The same workspace in Deep Void, Orbital Light, and Solar Storm.',
  },
  assembly: { asset: 'clicker-assembly', label: 'Assembly animation showing the Clicker parts coming together' },
  use: { asset: 'clicker-use', label: 'The three keys being pressed and their lights fading' },
};

const players = [...document.querySelectorAll('.player')].map(panel => {
  const video = panel.querySelector('video');
  const playback = panel.querySelector('.playback');
  const modes = panel.querySelector('.modes');
  const choices = [...modes.querySelectorAll('[data-preview]')];
  const stop = modes.querySelector('.stop');
  const caption = panel.querySelector('[aria-live]');
  const name = panel.querySelector('.player-header h2, .player-header h3').textContent;
  const player = { video, visible: false, auto: true, remotePause: () => video.pause() };
  let selected = choices.find(button => button.getAttribute('aria-pressed') === 'true');

  function updatePlayback() {
    const playing = !video.paused;
    playback.firstElementChild.textContent = playing ? 'Ⅱ' : '▶';
    playback.lastChild.textContent = playing ? ' Pause' : ' Play';
    playback.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + name);
  }

  function updateClip(button) {
    selected = button;
    const clip = clips[button.dataset.preview];
    video.pause();
    video.removeAttribute('src');
    video.poster = '../assets/082/' + clip.asset + '.webp';
    video.setAttribute('aria-label', clip.label);
    video.load();
    choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    if (caption) caption.textContent = clip.caption;
    if (stop) stop.disabled = true;
    updatePlayback();
  }

  player.play = async () => {
    players.forEach(other => { if (other !== player) other.remotePause(); });
    exampleVideos.forEach(example => example.pause());
    if (!video.hasAttribute('src')) video.src = '../assets/082/' + clips[selected.dataset.preview].asset + '.mp4';
    try {
      await video.play();
      if (stop) stop.disabled = false;
    } catch {
      updatePlayback();
    }
  };

  playback.addEventListener('click', () => {
    if (video.paused) {
      player.auto = !reducedMotion.matches;
      void player.play();
    } else {
      player.auto = false;
      video.pause();
    }
  });
  choices.forEach(button => button.addEventListener('click', () => {
    updateClip(button);
    player.auto = !reducedMotion.matches;
    void player.play();
  }));
  stop?.addEventListener('click', () => {
    player.auto = false;
    updateClip(selected);
  });
  for (const event of ['play', 'pause', 'emptied', 'error']) video.addEventListener(event, updatePlayback);
  updatePlayback();
  playback.hidden = false;
  modes.hidden = false;
  return player;
});

function autoplay() {
  if (document.hidden) {
    exampleVideos.forEach(video => video.pause());
  }
  if (reducedMotion.matches || document.hidden) {
    players.forEach(player => player.remotePause());
    return;
  }
  if (exampleVideos.some(video => !video.paused)) return;
  const visible = players.find(player => player.visible && player.auto);
  if (visible?.video.paused) void visible.play();
}

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const player = players.find(player => player.video === entry.target);
    const visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
    if (player) player.visible = visible;
    if (!visible) entry.target.pause();
  }
  autoplay();
}, { threshold: 0.5 });

players.forEach(player => observer.observe(player.video));
exampleVideos.forEach(video => {
  observer.observe(video);
  video.addEventListener('play', () => {
    players.forEach(player => player.remotePause());
    exampleVideos.forEach(other => { if (other !== video) other.pause(); });
  });
});
document.addEventListener('visibilitychange', autoplay);
reducedMotion.addEventListener('change', autoplay);
