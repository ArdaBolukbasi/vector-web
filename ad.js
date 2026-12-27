// The web page uses this file too: web/build.mjs copies it as it is, so it holds no type syntax.

// what cameras, chats, screenshots, downloads and picture generators call everything
const NOISE = /^(img|images?|imaj|pic|pictures?|photos?|foto|fotograf|resim|resmi|gorsel|whatsapp|ekran|goruntusu|alintisi|screenshot|screen|shot|chatgpt|gemini|generated|dall|copilot|dscn?|pxl|wa|indir|indirilen|downloads?|unnamed|untitled|adsiz|isimsiz|tasarim|file|dosya|scan|tarama|received|copy|kopya|kopyasi|at|am|pm|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|oca|sub|nis|haz|tem|agu|eyl|eki|kas|ara)\d*$/;

/** The name, without an extension, for what is drawn from the picture `source`: small plain letters, since old cutting
 *  programs stumble over others. A name that says nothing gives way to the day and time. */
export const fileName = (source = '', now = new Date()) => {
  const words = source.replace(/\.[a-z]\w{1,4}$/i, '').replace(/ı/g, 'i').normalize('NFKD').replace(/\p{M}/gu, '')
    .toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !NOISE.test(w));
  const name = words.join('-').slice(0, 60).replace(/-$/, '');
  const random = /[0-9a-f]{8}(-[0-9a-f]{4}){3}/.test(name);
  if (!random && words.some((w) => /[a-z]{3}/.test(w) && !/\d[a-z]/.test(w))) return name;
  if (name && name.length < 5) return `desen-${name}`;                    // 1.png, IMG_1234: the number is all there is
  const two = (n = 0) => String(n).padStart(2, '0');
  return `desen-${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}-${two(now.getHours())}${two(now.getMinutes())}`;
};
