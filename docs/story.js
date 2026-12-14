'use strict';
const get = id => document.getElementById(id);
const buttons = id => Array.from(get(id).querySelectorAll('button'));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const captionTrack = get('feature').querySelector('track');
if (location.protocol === 'file:') {
  const subtitles = "WEBVTT\n\n00:00:00.000 --> 00:00:03.000 line:8% align:center\n[Electronic pulse and three clicks]\n32 bodies. Three keys. One click.\n\n00:00:03.000 --> 00:00:07.000 line:8% align:center\nThe camera pulls back to reveal\nAlien Forma 0.9.0 for Windows.\n\n00:00:07.000 --> 00:00:11.000 line:8% align:center\nInside the case, the board, piezo disc\nand battery move into place.\n\n00:00:11.000 --> 00:00:14.000 line:8% align:center\nThe plate comes down.\nFour M2 screws turn into their seats.\n\n00:00:14.000 --> 00:00:17.000 line:8% align:center\nBlue switches drop into the plate.\nThe caps follow.\n\n00:00:17.000 --> 00:00:20.000 line:8% align:center\nThe Product panel separates 18 purchased\nitems from six fabricated ones.\n\n00:00:20.000 --> 00:00:24.000 line:8% align:center\nThe wheels move beside the RC car.\nEach wheel stays together as one unit.\n\n00:00:24.000 --> 00:00:27.000 line:8% align:center\nThe wheels move out from the car\nin an exploded view.\n\n00:00:27.000 --> 00:00:30.000 line:8% align:center\nThe four wheels return in sequence.\n\n00:00:30.000 --> 00:00:34.000 line:8% align:center\nThe orange car follows a 90° turn\non a gray test track.\n\n00:00:34.000 --> 00:00:38.000 line:8% align:center\nThree pistons move.\nDo the rods stay aligned with the pins?\n\n00:00:38.000 --> 00:00:42.000 line:8% align:center\n576 poses per cylinder. Peak offset\nfalls from 0.0696 to 0.0063 mm.\n\n00:00:42.000 --> 00:00:46.000 line:8% align:center\nA rectangle marks the relief area.\nThe editor checks the sampled wall.\n\n00:00:46.000 --> 00:00:49.000 line:8% align:center\nThe view moves under a can holder\nto reveal its sliding vent.\n\n00:00:49.000 --> 00:00:52.000 line:8% align:center\nThe can lifts out of the yellow barrel.\n\n00:00:52.000 --> 00:00:55.000 line:8% align:center\nThe Sketcher shows four mounting holes\nand the selected circle’s radius.\n\n00:00:55.000 --> 00:00:57.250 line:8% align:center\nAn MCP assistant can check the fit.\n\n00:00:57.250 --> 00:01:00.000 line:8% align:center\nAlien Forma 0.9.0 for Windows.\n[Music fades]\n\n";
  captionTrack.src = URL.createObjectURL(new Blob([subtitles],{type:'text/vtt'}));
} else captionTrack.src = captionTrack.dataset.file;
const playing = new Set();
const stopped = new Set();
const suspend = new Set();
const inSight = new Set();
const demos = Array.from(document.querySelectorAll('video.demo'));
const keyFilm = get('switch');
const engine = get('motor');
let keyEnd = null;
let raf;
function pauseOffscreen(v) {
  if (v.paused) return;
  suspend.add(v);
  v.pause();
}
async function play(v, intentional = true) {
  if (intentional) {
    preferred = v;
    triggerY = window.scrollY;
    stopped.delete(v);
  }
  if (!intentional && (reduced.matches || stopped.has(v) || document.hidden)) return;
  try { await v.play(); } catch (error) {
    if (error.name === 'AbortError') return;
    if (intentional) v.controls = true;
  }
}
function halt(v) {
  preferred = v;
  triggerY = window.scrollY;
  stopped.add(v);
  v.pause();
}
function changeClip(v, name, description) {
  pauseOffscreen(v);
  v.poster = 'media/' + name + '.jpg';
  v.src = 'media/' + name + '.mp4';
  v.setAttribute('aria-label', description);
  v.load();
  play(v);
}
function seek(v, at, resume) {
  if (!v.readyState && v.preload === 'none') v.preload = 'auto';
  v.currentTime = at;
  if (resume) play(v);
  else halt(v);
}
function wake() {
  if (!raf) raf = requestAnimationFrame(draw);
}
function draw() {
  raf = 0;
  if (playing.has(keyFilm)) updateKeys();
  if (playing.has(engine)) updateEngine();
  if (playing.has(gearVid)) updateGears();
  if (playing.has(keyFilm) || playing.has(engine) || playing.has(gearVid)) wake();
}
let preferred = null;
let triggerY = 0;
let scheduled = 0;
function syncPlayers() {
  scheduled = 0;
  const center = window.innerHeight / 2;
  if (preferred && (!inSight.has(preferred) || Math.abs(window.scrollY-triggerY) > center*.5)) preferred = null;
  let best = preferred;
  if (!best) {
    let distance = Infinity;
    for (const v of inSight) {
      const rect = v.getBoundingClientRect();
      const delta = Math.abs(rect.top + rect.height / 2 - center);
      if (delta < distance) { best = v; distance = delta; }
    }
  }
  for (const v of demos) if (v !== best || document.hidden) pauseOffscreen(v);
  if (best && best.paused) play(best,false);
}
function requestSync() {
  if (!scheduled) scheduled = requestAnimationFrame(syncPlayers);
}
const observer = new IntersectionObserver(events => {
  for (const event of events) {
    if (event.isIntersecting && event.intersectionRatio >= .26) inSight.add(event.target);
    else inSight.delete(event.target);
  }
  requestSync();
}, { threshold: [0, .26] });
window.addEventListener('scroll',requestSync,{passive:true});
window.addEventListener('resize',requestSync);
for (const v of demos) {
  const control = document.querySelector('[data-player="'+ v.id +'"]');
  if (control) control.addEventListener('click', () => {
    if (v === keyFilm && v.paused && keyEnd === null) {
      v.playbackRate = 1;
      v.currentTime = 0;
    }
    if (v.paused) play(v);
    else halt(v);
  });
  v.addEventListener('play', () => {
    if (v.paused) return;
    for (const other of demos) if (v !== other) pauseOffscreen(other);
    playing.add(v);
    stopped.delete(v);
    if (control) control.textContent = 'Pause';
    wake();
  });
  v.addEventListener('pause', () => {
    if (!suspend.delete(v)) stopped.add(v);
    playing.delete(v);
    if (control) control.textContent = 'Play';
  });
  v.addEventListener('error', () => {
    v.controls = true;
    if (v.nextElementSibling?.classList.contains('videoFallback')) return;
    const fallback = document.createElement('a');
    fallback.className = 'videoFallback';
    fallback.textContent = 'Open this recording ↗';
    fallback.href = v.src;
    v.insertAdjacentElement('afterend', fallback);
  });
  observer.observe(v);
}
function adjustPlayback() {
  if (document.hidden || reduced.matches) {
    for (const v of demos) pauseOffscreen(v);
  } else requestSync();
}
document.addEventListener('visibilitychange', adjustPlayback);
reduced.addEventListener('change', adjustPlayback);
function chapters(id, video) {
  const group = buttons(id);
  for (const b of group) b.addEventListener('click', () => seek(video, +b.dataset.at, true));
  function update() {
    let selected = group[0];
    for (const b of group) if (video.currentTime >= Number(b.dataset.at)) selected = b;
    for (const b of group) {
      b.classList.toggle('active', selected === b);
      if (b === selected) b.setAttribute('aria-current','step');
      else b.removeAttribute('aria-current');
    }
  }
  update();
  video.addEventListener('timeupdate', update);
}
chapters('chapters', get('feature'));
chapters('steps', get('assembly'));
document.querySelector('.play').addEventListener('click', () => play(get('feature')));
const keys = buttons('pad');
const levels = Array.from(document.querySelectorAll('.readouts div'));
const strokes = [[.52,.99], [1.34,1.81], [2.16,2.66], [4.80,5.57]];
function distance(time, track) {
  let a = track[0];
  for (const b of track.slice(1)) {
    if (time <= b[0]) {
      const x = Math.min(1,Math.max(0,(time-a[0])/(b[0]-a[0])));
      return Math.abs(a[1] + (b[1] - a[1]) * x);
    }
    a = b;
  }
  return 0;
}
function updateKeys() {
  const now = keyFilm.currentTime;
  if (keyEnd !== null && now >= keyEnd) {
    keyEnd = null;
    halt(keyFilm);
    get('keyStatus').textContent = 'Stroke complete. The key returned to rest.';
  }
  let count = 0;
  window.travel.forEach((track, i) => {
    const n = distance(now, track);
    levels[i].querySelector('b').textContent = n.toFixed(2);
    levels[i].style.setProperty('--press', (25*n) + '%');
    keys[i].classList.toggle('down', n > .1);
    if (n > .1) count++;
  });
  keys[3].classList.toggle('down', count === 3);
}
keyFilm.addEventListener('seeked', updateKeys);
keyFilm.addEventListener('pause', updateKeys);
keys.forEach((b,i) => b.addEventListener('click', () => {
  const [a,z] = strokes[i];
  keyFilm.playbackRate = 0.45;
  keyEnd = z+.06;
  get('keyStatus').textContent = b.innerText + ' selected. Full travel is four millimeters.';
  seek(keyFilm,a-.045,true);
}));
function selector(control,video,choices,caption,still) {
  const controls = buttons(control);
  for (const b of controls) b.addEventListener('click', () => {
    const name = b.dataset.clip;
    controls.forEach(other => other.setAttribute('aria-pressed',String(other === b)));
    changeClip(get(video), name, choices[name][0]);
    get(caption).textContent = choices[name][1];
    if (still) get(still).href = 'media/' + name + '-full.png';
  });
}
selector('carControls', 'car', {
  tray:['Wheels arranged in a tray','Four wheel groups move beside the chassis. Each remains an identifiable item in the layout.'],
  disassembly:['Four complete wheels pull away from the car','An exploded view moves each wheel out as a unit, keeping its seven modeled bodies together.'],
  rebuild:['Four wheels move back into their assembly positions','Reverse the sequence to show where each wheel goes. The study leaves the manufacturing geometry untouched.'],
  drive:['RC car follows a right-angle turn','Follow a guided camera along an 800 mm route with a 90° turn. Wheel rotation follows the prescribed path.']
},'carCaption');
selector('toolControls','editor',{
  sketch:['Selecting mounting holes in the Sketcher','Open a sketch from the history. Select a circle to see its center, 1.60 mm radius and linked constraint in Properties.'],
  detail:['Checking a rectangular relief patch on a flat plate','On a flat plate, mark a 36 × 12 mm area and set a 0.8 mm transition. Check area reports a minimum sampled wall of 2.000 mm. This geometric estimate applies only to this example.'],
  plan:['Selecting purchased and fabricated components','The Product panel filters 24 physical items into 18 purchased and six fabricated. Combine identical items on the parts sheet and export PDF, CSV or XLSX.'],
  studio:['Moving parts and keyframes in the animation editor','The saved assembly study has separate tracks for parts, camera, scene, appearance and annotations. Select a joint to edit its keyframes.']
},'editorCaption','still');
get('under').addEventListener('click',() => seek(get('honey'),1.52,false));
let cylinder = 1;
const slider = get('pose');
const trace = window.rodTrace;
function updateEngine(index) {
  const j = Math.min(575,index ?? Math.round(engine.currentTime*72));
  get('old').textContent = (trace[0][cylinder][j]/1e6).toFixed(4);
  get('new').textContent = (trace[1][cylinder][j]/1e6).toFixed(4);
  get('hair').setAttribute('transform','translate(' + j + ',0)');
  get('degrees').textContent = (j*1.25).toFixed(2) + '°';
  slider.value = String(j);
  slider.setAttribute('aria-valuetext',get('degrees').textContent+' original '+get('old').textContent+' revised '+get('new').textContent+' millimeters');
}
function showCylinder(which) {
  cylinder = which;
  buttons('cylinders').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===which)));
  ['before','after'].forEach((name,i) => {
    const path = trace[i][which].map((d,n) => (n ? 'L' : 'M') + n + ' ' + (180-180*d/80000).toFixed(3)).join('');
    document.querySelector('#plot .'+name).setAttribute('d',path);
  });
  updateEngine();
}
function pickPose(index) {
  seek(engine,index/72,false);
  updateEngine(index);
}
slider.addEventListener('input', () => pickPose(Number(slider.value)));
buttons('cylinders').forEach((b,i)=>b.addEventListener('click',()=> showCylinder(i)));
get('worst').addEventListener('click',() => {
  const values = trace[0][cylinder];
  pickPose(values.indexOf(Math.max(...values)));
});
showCylinder(1);
const gearVid = get('gears');
const gearControl = get('gearPose');
const gaps = window.gearGap;
let pinned = null;
let displayed = -1;
function updateGears() {
  const current = pinned ?? Math.min(480,Math.round(gearVid.currentTime*60));
  if (displayed === current) return;
  displayed = current;
  get('inAngle').textContent = current*1.5 + '°';
  get('outAngle').textContent = (-current*.75) + '°';
  get('gearTime').textContent = (current/60).toFixed(2) + ' s';
  get('gearDistance').textContent = (gaps[current]/1e6).toFixed(4)+' mm';
  gearControl.value = String(current);
  gearControl.setAttribute('aria-valuetext',get('gearTime').textContent+', input '+get('inAngle').textContent+', output '+get('outAngle').textContent+', gap '+get('gearDistance').textContent);
}
function inspectGear(j) {
  pinned = j;
  // Both gears and the camera return exactly to the starting pose at eight seconds.
  seek(gearVid,j === 480 ? 0 : j/60,false);
  updateGears();
}
gearControl.addEventListener('input', () => inspectGear(+gearControl.value));
get('oneTurn').addEventListener('click', () => inspectGear(240));
get('minGap').addEventListener('click', () => inspectGear(gaps.indexOf(Math.min(...gaps))));
gearVid.addEventListener('play',()=>{ pinned = null; updateGears(); });
gearVid.addEventListener('seeked',()=>{
  if (pinned !== null && Math.abs(gearVid.currentTime-(pinned%480)/60) > .01) pinned=null;
  updateGears();
});
gearVid.addEventListener('pause',updateGears);
updateGears();
const prompts = ["Inspect this clicker without editing. Group the physical items by what I need to make and what I need to buy. Keep helpers off the list. Combine identical components by part code and flag anything without a classification. Show the quantities before exporting a sheet.","With the I3 study open, identify the pin center and the small-end center on each connecting rod. Confirm the local coordinates. Compare their distance at 576 evenly spaced poses per cylinder across 720 degrees. Flag offsets over 0.01 mm. If a request times out, report the last confirmed pose and resume from there. Do not change the project.","Use the red marker as the center of a 36 × 12 mm relief patch on the selected face. Keep the surface outside it unchanged. Use a 0.8 mm transition inside the outline. Check for a sampled wall below 0.8 mm and report any mesh warnings. Show me the preview and wait before committing the edit.","Plan a wheel removal sequence. Keep each tire, rim and axle hardware together as a group. Show an exploded view first, then reverse the order for assembly. Identify any overlap along the path and distinguish a bounds warning from a confirmed surface intersection. Keep the manufacturing positions unchanged.","Open the “01 · Two turns to one” study in the current Solar Reducer project. Without saving changes, compare the input and output rotations at 0, 2, 4, 6 and 8 seconds. Use cumulative angles relative to the start. Check the surface gap between the 20T and 40T gears at each pose against 0.05 mm. List any unverified pose separately. Return to the initial pose."];
get('example').addEventListener('change',() => {
  get('quote').textContent = prompts[Number(get('example').value)];
  get('copied').textContent = '';
});
get('copy').addEventListener('click',async () => {
  try {
    await navigator.clipboard.writeText(get('quote').textContent);
    get('copied').textContent = 'Prompt copied.';
  } catch {
    const r = document.createRange();
    r.selectNodeContents(get('quote'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(r);
    get('copied').textContent = 'Selected. Press Ctrl+C to copy.';
  }
});

const teaser = document.querySelector('.tease');
if (!reduced.matches && !document.hidden) teaser.play().catch(()=>{});
reduced.addEventListener('change', () => { if (reduced.matches) teaser.pause(); });

const pinSteps = [
  ['Blue marker 1 on the face of the amber gear in the Model tab','With an agent connected, choose Model, then Mark. Pick blue and click the small gear. The marker identifies the body and records a local point on its face.'],
  ['A question next to the same blue dot asks which gap to check','The agent reads marker 1 and finds the 20-tooth driver. It asks whether to check the gap to the 40-tooth gear. Here the dot selects a body. It does not specify two measurement endpoints.'],
  ['A check mark beside a measured surface separation of 0.1040 mm','At 1.57 seconds (sample index 94 at 60 Hz), the measured surface gap between the two bodies was 0.1040 mm. The agent adds the result to the original marker. The screenshot shows the reply in Model after the preview stops.']
];
const pins=buttons('pinControls');
pins.forEach((button,i) => button.addEventListener('click',()=>{
  const path='media/point'+button.dataset.point+'.png';
  pins.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  get('pinShot').src=path;
  get('pinShot').alt=pinSteps[i][0];
  get('pinLabel').textContent=pinSteps[i][1];
  get('fullPoint').href=path;
}));
