// 沒有這個檔，網站照樣能用：影片有瀏覽器自己的控制列，常見問題點了就開
(() => {
  // 介紹影片：按「看介紹」或影片的封面就開始播
  const film = document.querySelector('#film video'), start = document.querySelector('#film .start');
  if (film && start) {
    const go = () => { film.controls = true; start.hidden = true; film.preload = 'auto'; film.play().catch(() => {}); };
    film.controls = false; start.hidden = false;      // 還沒播之前用自己的鈕，播了才換成瀏覽器的控制列
    start.addEventListener('click', () => { go(); film.focus({ preventScroll: true }); });
    document.querySelector('[data-play]')?.addEventListener('click', go);
  }
  // 最上面那個會動的畫面：給一顆鈕，可以停、可以再播。要減少動態的人一開始是停著的
  const reel = document.querySelector('.reel video'), sw = document.querySelector('.motion');
  if (reel && sw) {
    const show = () => { sw.textContent = reel.paused ? sw.dataset.play : sw.dataset.pause; };
    sw.addEventListener('click', () => { if (reel.paused) reel.play().catch(() => {}); else reel.pause(); });
    ['play', 'pause', 'emptied'].forEach((e) => reel.addEventListener(e, show));      // emptied：換成另一支的時候（手機轉橫、換深色）
    show(); sw.hidden = false;
  }
  // 印出來、存成 PDF 時，常見問題全部打開
  addEventListener('beforeprint', () => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
})();
