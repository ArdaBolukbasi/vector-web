// Google Analytics counts a visit only after the visitor says yes. The answer stays in this browser; #ask brings the question back.
const ID = 'G-0359XS5JJM', KEY = 'ziyaret-sayimi';
const answer = (v) => { try { return v ? localStorage.setItem(KEY, v) : localStorage.getItem(KEY); } catch { return null; } };   // storage can be shut off

function count() {
  window.dataLayer = [];
  const gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  // cookie_domain none: the cookie stays on this address, ardabolukbasi.com does not get it
  gtag('config', ID, { cookie_domain: 'none', allow_google_signals: false, allow_ad_personalization_signals: false });
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=' + ID }));
}

function ask() {
  if (document.getElementById('izin')) return;
  document.body.insertAdjacentHTML('beforeend', `<section id="izin" aria-label="Ziyaret sayımı izni"><style>
#izin{position:fixed;z-index:9;inset:auto 0 0;display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;justify-content:center;padding:12px 18px;background:#14110d;color:#fff;font-size:17px;line-height:1.35}
#izin p{margin:0;max-width:none}#izin a{color:inherit}#izin div{display:flex;gap:10px}
#izin button{min-width:92px;min-height:44px;border:2px solid #fff;border-radius:6px;background:none;color:#fff;font:600 20px/1 Cond,sans-serif;cursor:pointer}
#izin button:hover{background:#fff;color:#14110d}#izin :focus-visible{outline:3px solid #ffd21e;outline-offset:3px}</style>
<p>Ziyaretleri Google Analytics çereziyle sayalım mı? Görselin gönderilmez. <a href="/#kvkk">Ayrıntı</a></p><div><button>Olur</button><button>Hayır</button></div></section>`);
  const bar = document.getElementById('izin'), [yes, no] = bar.querySelectorAll('button'), law = document.getElementById('law');
  bar.querySelector('a').onclick = (e) => { if (law) { e.preventDefault(); law.click(); } };
  yes.onclick = () => { bar.remove(); if (answer() !== 'olur') count(); answer('olur'); };
  no.onclick = () => {
    const counting = answer() === 'olur';
    answer('hayır'); bar.remove();
    for (const c of document.cookie.split('; ')) if (c.startsWith('_ga')) document.cookie = c.split('=')[0] + '=; path=/; max-age=0';
    if (counting) location.reload();                       // the only way to stop a counter that runs
  };
}

if (answer() === 'olur') count(); else if (!answer()) ask();
document.getElementById('ask')?.addEventListener('click', () => { document.getElementById('kvkk').close(); ask(); });
