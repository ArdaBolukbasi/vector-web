<div align="center">
  <img src="icon.png" width="88" alt="Vector mascot: a smiling utility knife" />
  <h1>Vector</h1>
  <p>Turns blurry pattern photos into clean, cut-ready black-and-white vectors, right in the browser.</p>
  <p><a href="https://vector.ardabolukbasi.com"><b>Try it live: vector.ardabolukbasi.com</b></a></p>
</div>

![Vector home screen](images/home.webp)

## What it does

Vinyl and stencil cutters need closed, smooth outlines. The patterns people actually have are low-resolution photos and screenshots. Vector repairs the pattern, redraws its edges and returns an EPS, SCV (CASmate) or SVG file for cutting and design software.

Free, no account, no upload: the picture never leaves the visitor's device.

## Result

The original is on the left of the slider, the vector on the right.

![Original and vector side by side](images/result.webp)

The outline view shows only the lines the knife will follow.

![Outline view](images/outline.webp)

<p align="center">
  <img src="images/mobile-home.webp" width="300" alt="Home screen on a phone" />
  &nbsp;&nbsp;
  <img src="images/mobile-result.webp" width="300" alt="Result screen on a phone" />
</p>

## How it works

1. **Read the picture.** The engine separates ink from paper and checks how clean the source is.
2. **Repair the pattern.** Symmetry and repeated motifs help restore damaged parts. Rings and dots are redrawn as true shapes.
3. **Trace and smooth.** Potrace turns the shapes into curves, then the engine smooths them while keeping sharp tips sharp.
4. **Check for cutting.** Every outline is tested: closed, and not crossing itself or another line.

## Architecture

| Layer | Technology |
| --- | --- |
| Pattern engine | Python, NumPy, OpenCV, SciPy, scikit-image, Shapely |
| Tracing | Potrace, compiled to WebAssembly |
| Browser runtime | Pyodide in a Web Worker, so the page never freezes |
| Web interface | HTML, CSS and JavaScript, no framework |
| Desktop editor | Tauri, React, TypeScript, Paper.js |
| Hosting | GitHub Pages, no application server |

## Good to know

- The first visit downloads about 57 MB; later visits use the browser cache.
- Most patterns take 1 to 5 minutes, depending on the device.
- The interface is in Turkish.

## In this repository

This is the live site, published with GitHub Pages.

| File | What it is |
| --- | --- |
| `index.html` | The whole page |
| `worker.js` | Starts Python in the browser and runs the engine |
| `izin.js` | Asks before Google Analytics counts a visit |
| `engine.zip` | The pattern engine, Python source |
| `potrace/` | Potrace 1.16 for WebAssembly, with its GPL licence, source and build script |

Developed by **Arda Bölükbaşı**.
