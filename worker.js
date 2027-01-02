// The engine runs here, away from the page, so the page never freezes. Nothing leaves the device.
import { loadPyodide } from 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs';       // sw.js names this version too
import createPotrace from './potrace/potrace.mjs';

const say = (m) => postMessage(m);
let potrace = null, convert = null;
const ready = (async () => {
  const py = await loadPyodide();
  await py.loadPackage(['numpy', 'opencv-python', 'pillow', 'scikit-image', 'scipy', 'shapely'], { messageCallback: () => {} });
  py.registerJsModule('potrace_wasm', {
    run(args, bmp) {
      potrace.FS.writeFile('/in.bmp', bmp);
      return potrace.callMain([...args, '-o', '/out.svg', '/in.bmp']) === 0 ? potrace.FS.readFile('/out.svg') : null;
    },
  });
  const engine = await fetch('engine.zip?4bf466c4');
  if (!engine.ok) throw Error('engine.zip ' + engine.status);
  py.unpackArchive(await engine.arrayBuffer(), 'zip', { extractDir: '/engine' });
  convert = py.runPython("import sys; sys.path.insert(0, '/engine'); import baslat; baslat.cevir");
  return py;
})();
ready.then(() => say({ ready: true }), (e) => { console.error(e); say({ error: 'load' }); });

onmessage = async ({ data }) => {
  try {
    const py = await ready;
    potrace = await createPotrace();                         // a fresh one each time: it is a program that runs once
    py.FS.writeFile('/in.img', new Uint8Array(data.image));
    const out = convert('/in.img', (part) => say({ part }), data.scale ?? 1);      // (a page opened before this version sends none)
    const [eps, svg, scv, objects, faults] = out.toJs();
    out.destroy();
    say({ eps, svg, scv, objects, faults });
  } catch (e) {
    console.error(e);
    say({ error: 'convert' });
  }
};
