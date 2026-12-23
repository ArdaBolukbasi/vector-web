// Google Analytics counts a visit only after the visitor accepts all cookies. The answer stays in this browser; #ask brings the question back.
const ID = 'G-0359XS5JJM', KEY = 'cerez';
const answer = (v) => { try { return v ? localStorage.setItem(KEY, v) : localStorage.getItem(KEY); } catch { return null; } };   // storage can be shut off

function count() {
  window.dataLayer = [];
  const gtag = function () { window.dataLayer.push(arguments); };
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  gtag('config', ID);
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=' + ID }));
}

function ask() {
  if (document.getElementById('izin')) return;
  document.body.insertAdjacentHTML('beforeend', `<section id="izin" aria-label="Çerez tercihi"><style>
#izin{position:fixed;z-index:9;inset:auto 0 0;display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;justify-content:center;padding:12px 18px;background:#14110d;color:#fff;font-size:17px;line-height:1.35}
#izin p{margin:0;max-width:none}#izin a{color:inherit}#izin div{display:flex;gap:10px}
#izin button{min-height:44px;padding:0 16px;border:2px solid #fff;border-radius:6px;background:none;color:#fff;font:600 20px/1 Cond,sans-serif;cursor:pointer}
#izin button:hover{background:#fff;color:#14110d}#izin :focus-visible{outline:3px solid #ffd21e;outline-offset:3px}</style>
<p>Ziyaretleri saymak için çerez kullanmak istiyoruz. Görselin gönderilmez. <a href="/#kvkk">Ayrıntı</a></p><div><button>Yalnız gerekli</button><button>Tümünü kabul et</button></div></section>`);
  const bar = document.getElementById('izin'), [no, yes] = bar.querySelectorAll('button'), law = document.getElementById('law');
  bar.querySelector('a').onclick = (e) => { if (law) { e.preventDefault(); law.click(); } };
  yes.onclick = () => { bar.remove(); if (answer() !== 'tümü') count(); answer('tümü'); };
  no.onclick = () => {
    const counting = answer() === 'tümü';
    answer('gerekli'); bar.remove();
    for (const c of ['_ga', ID.replace('G-', '_ga_')]) document.cookie = `${c}=; domain=ardabolukbasi.com; path=/; max-age=0`;   // Google keeps them there
    if (counting) location.reload();                       // the only way to stop a counter that runs
  };
}

if (answer() === 'tümü') count(); else if (!answer()) ask();
document.getElementById('ask')?.addEventListener('click', () => { document.getElementById('kvkk').close(); ask(); });
