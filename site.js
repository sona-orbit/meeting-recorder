// 按「看介紹」或影片的封面就開始播；瀏覽器的語言跟這一頁不同時，上面出現一條「有你的語言」（只在預覽和私人頁，上線後由官網共用的 lang.js 提示）。沒有這個檔，網站照樣能用
(() => {
  const film = document.querySelector('#film video'), start = document.querySelector('#film .start');
  if (film && start) {
    const go = () => { film.controls = true; start.hidden = true; film.preload = 'auto'; film.play().catch(() => {}); };
    film.controls = false; start.hidden = false;      // 還沒播之前用自己的鈕，播了才換成瀏覽器的控制列
    start.addEventListener('click', () => { go(); film.focus({ preventScroll: true }); });
    document.querySelector('[data-play]')?.addEventListener('click', go);
  }

  const { lang, hints } = window.PAGE, KEY = 'meeting-recorder-lang';
  const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } }, set = (v) => { try { localStorage.setItem(KEY, v); } catch {} };
  document.querySelectorAll('.langs a').forEach((a) => a.addEventListener('click', () => set(a.hreflang)));
  if (get()) return;
  const pick = (l) => /^zh\b.*(hant|tw|hk|mo)/i.test(l) ? 'zh-Hant' : /^zh/i.test(l) ? 'zh-Hans' : /^pt/i.test(l) ? 'pt-BR' : l.slice(0, 2);
  const want = pick(navigator.language || 'en');
  if (want === lang || !hints[want]) return;
  const bar = document.createElement('p'), a = document.createElement('a'), x = document.createElement('button');
  bar.className = 'hint'; bar.lang = want; a.href = hints[want][1]; a.textContent = hints[want][0]; x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'OK');
  a.onclick = () => set(want); x.onclick = () => { set(lang); bar.remove(); };
  bar.append(a, x); document.body.prepend(bar);
})();
