// The engine runs here, away from the page, so the page never freezes. Nothing leaves the device.
import { loadPyodide } from 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs';
import createPotrace from './potrace/potrace.mjs';

const say = (m) => postMessage(m);
let potrace = null;
const ready = (async () => {
  const py = await loadPyodide();
  await py.loadPackage(['numpy', 'opencv-python', 'pillow', 'scikit-image', 'scipy', 'shapely'], { messageCallback: () => {} });
  py.registerJsModule('potrace_wasm', {
    run(args, bmp) {
      potrace.FS.writeFile('/in.bmp', bmp);
      return potrace.callMain([...args, '-o', '/out.svg', '/in.bmp']) === 0 ? potrace.FS.readFile('/out.svg') : null;
    },
  });
  return py;
})();
ready.catch(() => say({ error: 'load' }));

let convert = null;
onmessage = async ({ data }) => {
  try {
    const py = await ready;
    if (data.engine) {
      py.unpackArchive(data.engine, 'zip', { extractDir: '/engine' });
      convert = py.runPython("import sys; sys.path.insert(0, '/engine'); import baslat; baslat.cevir");
      say({ ready: true });
      return;
    }
    potrace = await createPotrace();                         // a fresh one each time: it is a program that runs once
    py.FS.writeFile('/in.img', new Uint8Array(data.image));
    const out = convert('/in.img', (part) => say({ part }));
    const [eps, svg, objects, faults] = out.toJs();
    out.destroy();
    say({ eps, svg, objects, faults });
  } catch (e) {
    console.error(e);
    say({ error: convert ? 'convert' : 'load' });
  }
};
