// shared animation helpers from maketler_v2.html (talk(id,ms), hop, idle). Screen files may add their own.

{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const timers = new Map();
// Lip flap: while a line plays, the mouth opens and closes at random heights (~8 times a second).
function talk(id, ms = 1700, bubble) {
  const f = document.getElementById(id); if (!f) return Promise.resolve();
  const m = f.querySelector('.mouth');
  clearInterval(timers.get(id)); f.classList.add('talking'); bubble && bubble.classList.add('speaking');
  if (!reduce) timers.set(id, setInterval(() => { m.style.transform = `translate(-50%,-50%) scaleY(${(.25 + Math.random() * .75).toFixed(2)})`; }, 120));
  return new Promise(r => setTimeout(() => { clearInterval(timers.get(id)); m.style.transform = ''; f.classList.remove('talking'); bubble && bubble.classList.remove('speaking'); r(); }, ms));
}
const hop = id => { const f = document.getElementById(id); if (!f || reduce) return; f.classList.remove('hop'); void f.offsetWidth; f.classList.add('hop'); };
document.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => {
  const id = b.dataset.say, box = b.closest('.bub,.audio');
  if (id === 'w1') { const g = document.querySelector('#w1 .gl'); g.classList.add('on'); setTimeout(() => g.classList.remove('on'), 1800); return; }
  talk(id, 1700, box);
}));
const wait = ms => new Promise(r => setTimeout(r, ms));
// Demo loops per frame (so the owner sees the motion without tapping).
async function loop(fn, gap) { for (;;) { await fn(); await wait(gap); } }
// (old maketler_v2 demo loops removed: each screen file runs its own demo)
window.talk = talk; window.hop = hop; window.wait = wait;
}
