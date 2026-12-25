/* 게임방 복귀 버튼 (5gradegame 공통)
   게임 파일 맨 끝에 <script src="home-button.js" defer></script> 한 줄만 넣으면 됩니다.
   - 왼쪽 가장자리 가운데에 작은 탭으로 붙어 게임 화면을 거의 가리지 않습니다.
   - 한 번 누르면 "게임방으로" 글자가 펼쳐지고, 한 번 더 누르면 첫 화면으로 갑니다.
     (게임 중 실수로 눌러 나가는 일을 막기 위해서입니다. 3초 뒤 저절로 접힙니다.)
   - 탭을 위아래로 끌면 자리를 옮길 수 있고, 옮긴 자리는 게임마다 기억합니다. */
(function () {
  if (window.top !== window.self || document.getElementById('gg-home')) return;
  var HOME = './';
  var KEY = 'gg-home-y:' + location.pathname;

  var host = document.createElement('div');
  host.id = 'gg-home';
  host.style.cssText = 'all:initial;position:fixed;left:0;top:0;width:0;height:0;z-index:2147483000;';
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  root.innerHTML =
    '<style>' +
    ':host{all:initial}' +
    'button{all:initial;box-sizing:border-box;position:fixed;left:0;display:flex;align-items:center;gap:8px;' +
    'height:48px;min-width:30px;padding:0 9px 0 7px;border-radius:0 14px 14px 0;cursor:pointer;' +
    'background:rgba(23,32,72,.42);color:#fff;font:700 15px/1 system-ui,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'box-shadow:0 2px 8px rgba(0,0,0,.18);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);' +
    'touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;' +
    'transition:background .18s,padding .18s,opacity .18s;opacity:.75;transform:translateY(-50%)}' +
    'button:hover,button:focus-visible{opacity:1;background:rgba(23,32,72,.7);outline:none}' +
    'button:focus-visible{box-shadow:0 0 0 3px #ffb347}' +
    'button.open{opacity:1;background:#233369;padding:0 16px 0 12px}' +
    'svg{width:18px;height:18px;flex:none}' +
    'span{display:none;white-space:nowrap;letter-spacing:-.02em}' +
    'button.open span{display:inline}' +
    '@media print{button{display:none}}' +
    '</style>' +
    '<button type="button" aria-label="게임방으로 돌아가기">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>' +
    '<span>게임방으로 →</span></button>';

  var btn = root.querySelector('button');
  var y = parseFloat(localStorage.getItem(KEY));
  function place(v) {
    var h = window.innerHeight;
    y = Math.min(Math.max(v, 40), h - 40);
    btn.style.top = y + 'px';
  }
  place(isNaN(y) ? window.innerHeight / 2 : y);
  window.addEventListener('resize', function () { place(y); });

  var timer, startY = 0, startTop = 0, moved = false, down = false;
  function close() { btn.classList.remove('open'); }
  function stop(e) { e.stopPropagation(); }
  ['mousedown', 'mouseup', 'click', 'touchstart', 'touchmove', 'touchend', 'keydown', 'keyup', 'wheel']
    .forEach(function (t) { btn.addEventListener(t, stop); });

  btn.addEventListener('pointerdown', function (e) {
    e.stopPropagation(); e.preventDefault();
    down = true; moved = false; startY = e.clientY; startTop = y;
    try { btn.setPointerCapture(e.pointerId); } catch (_) {}
  });
  btn.addEventListener('pointermove', function (e) {
    if (!down) return;
    e.stopPropagation();
    if (Math.abs(e.clientY - startY) > 8) moved = true;
    if (moved) place(startTop + e.clientY - startY);
  });
  btn.addEventListener('pointerup', function (e) {
    if (!down) return;
    e.stopPropagation(); down = false;
    if (moved) { try { localStorage.setItem(KEY, String(Math.round(y))); } catch (_) {} return; }
    activate();
  });
  btn.addEventListener('pointercancel', function () { down = false; });
  btn.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
  });

  function activate() {
    if (btn.classList.contains('open')) { location.href = HOME; return; }
    btn.classList.add('open');
    clearTimeout(timer); timer = setTimeout(close, 3000);
  }

  (document.body || document.documentElement).appendChild(host);
})();
