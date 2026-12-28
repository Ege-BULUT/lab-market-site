const $ = s => document.querySelector(s), stage = $('#stage'), start = $('#start'), wait = $('.wait'), full = $('#full'), close = $('#close'); let frame = null;
// two pages, / in English and /tr/ in Turkish; a Turkish browser that has not chosen goes to /tr/ once
const lang = document.documentElement.lang;
if (lang === 'en' && !localStorage.getItem('mincik-site-lang') && navigator.language.startsWith('tr')) location.replace('/tr/' + location.hash);
$('#lang').onclick = () => localStorage.setItem('mincik-site-lang', lang === 'tr' ? 'en' : 'tr');
const small = () => matchMedia('(max-width: 860px), (max-height: 520px)').matches;
start.onclick = () => { // the demo loads only when somebody asks for it; on a phone it takes the whole screen
  frame = Object.assign(document.createElement('iframe'), { src: `/demo/?lang=${lang}`, title: 'Lab Market demo', allow: 'autoplay; fullscreen' });
  stage.append(frame); start.hidden = true; wait.hidden = close.hidden = false;
  if (small()) document.body.classList.add('playing'); else { full.hidden = !stage.requestFullscreen; stage.scrollIntoView({ block: 'center' }); }
  frame.focus();
};
addEventListener('message', e => { if (e.origin !== location.origin || !frame || e.source !== frame.contentWindow || !e.data?.mincik) return; if (e.data.mincik === 'close') return close.onclick(); if (e.data.mincik === 'failed') { stage.classList.add('on'); wait.hidden = true; close.hidden = false; return; } /* the frame says why, in its own words */ stage.classList.add('on'); wait.hidden = close.hidden = true; /* the demo's own Exit button closes it now */ frame.focus(); });
close.onclick = () => { document.body.classList.remove('playing'); stage.classList.remove('on'); frame?.remove(); frame = null; close.hidden = wait.hidden = full.hidden = true; start.hidden = false; $('#demo').scrollIntoView(); start.focus({ preventScroll: true }); };
full.onclick = () => stage.requestFullscreen().then(() => frame?.focus()).catch(() => { full.hidden = true; });

const lines = [...document.querySelectorAll('.slip button')], view = $('#view'), load = i => Object.assign(new Image(1440, 810), { src: `/img/r${i}.webp`, alt: lines[i].textContent });
lines.forEach((b, i) => { b.onclick = async () => { lines.forEach(q => q.setAttribute('aria-pressed', q === b)); const m = load(i); await m.decode().catch(() => 0); if (b.getAttribute('aria-pressed') !== 'true') return; view.append(m); setTimeout(() => { while (view.children.length > 1) view.firstChild.remove(); }, 460); }; b.onpointerenter = () => load(i); });
