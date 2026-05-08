// Shared navbar injected into all pages
(function () {
  const style = document.createElement('style');
  style.textContent = `
    .navbar{position:sticky;top:0;z-index:1000;background:#111827;display:flex;justify-content:space-between;align-items:center;padding:0 40px;height:62px;border-bottom:1px solid rgba(255,255,255,0.08);box-shadow:0 2px 12px rgba(0,0,0,.25);font-family:'Noto Sans TC',Arial,sans-serif}
    .nav-brand{font-size:19px;font-weight:700;color:#ea580c;text-decoration:none;letter-spacing:1px}
    .nav-links{display:flex;gap:4px;align-items:center}
    .nav-links a{color:#d1d5db;text-decoration:none;padding:7px 13px;border-radius:6px;font-size:14px;transition:all .2s}
    .nav-links a:hover{background:rgba(234,88,12,.15);color:#ea580c}
    @media(max-width:680px){.navbar{padding:0 16px}.nav-links a{padding:6px 8px;font-size:13px}}
  `;
  document.head.appendChild(style);

  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <a class="nav-brand" href="/start1.html">健身工作坊</a>
    <div class="nav-links">
      <a href="/start1.html">首頁</a>
      <a href="/index1.html">關於我們</a>
      <a href="/class/course.html">課程介紹</a>
      <a href="/equipment.html">器材購買</a>
      <a href="/connection/connection1.html">聯絡我們</a>
      <a href="/cart.html" style="position:relative">
      購物車 <span id="cart-badge" style="position:absolute;top:-6px;right:-8px;background:#e53e3e;color:#fff;border-radius:50%;min-width:18px;height:18px;font-size:11px;display:none;align-items:center;justify-content:center;padding:0 4px;line-height:1"></span>
    </a>
    <a href="/logout">登出</a>
    </div>
  `;
  document.body.prepend(nav);

  // Show logged-in username in navbar
  fetch('/me')
    .then(r => r.json())
    .then(data => {
      if (data.帳號) {
        const userBadge = document.createElement('span');
        userBadge.style.cssText = 'color:#ea580c;font-size:14px;padding:7px 13px;border:1px solid rgba(234,88,12,.3);border-radius:6px;';
        userBadge.textContent = '👤 ' + data.帳號;
        nav.querySelector('.nav-links').prepend(userBadge);
      }
    })
    .catch(() => {});

  // Cart count badge
  fetch('/cart/count').then(r=>r.json()).then(d=>{
    const b = document.getElementById('cart-badge');
    if (b) {
      if (d.count > 0) { b.textContent = d.count; b.style.display = 'flex'; }
      else { b.textContent = ''; b.style.display = 'none'; }
    }
  }).catch(()=>{});
})();
