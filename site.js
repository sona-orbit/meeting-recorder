// 按「看介紹」或影片的封面就開始播。沒有這個檔，網站照樣能用
(() => {
  const film = document.querySelector('#film video'), start = document.querySelector('#film .start');
  if (film && start) {
    const go = () => { film.controls = true; start.hidden = true; film.preload = 'auto'; film.play().catch(() => {}); };
    film.controls = false; start.hidden = false;      // 還沒播之前用自己的鈕，播了才換成瀏覽器的控制列
    start.addEventListener('click', () => { go(); film.focus({ preventScroll: true }); });
    document.querySelector('[data-play]')?.addEventListener('click', go);
  }
})();
