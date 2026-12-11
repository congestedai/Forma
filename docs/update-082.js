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

const motion = document.querySelector('#motion');
const status = document.querySelector('#motion-status');
const controls = [...document.querySelectorAll('[data-animation]')];
const poster = { file: motion.getAttribute('src'), alt: motion.alt };
const previews = {
  assembly: { file: '../assets/082/clicker-triade-mx-assembly.gif', alt: 'Montagem animada com os LEDs entrando por baixo da placa', label: 'Montagem do Clicker em reprodução.' },
  use: { file: '../assets/082/clicker-triade-mx-use.gif', alt: 'Animação das três teclas acionadas e da luz diminuindo', label: 'Demonstração das teclas em reprodução.' },
};

controls.forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.animation;
  const presentation = previews[action] ?? poster;
  motion.src = presentation.file;
  motion.alt = presentation.alt;
  status.textContent = presentation.label ?? 'Animação parada.';
  controls.forEach(control => {
    if (control.dataset.animation === 'stop') control.disabled = action === 'stop';
    else control.setAttribute('aria-pressed', String(control === button));
  });
}));
