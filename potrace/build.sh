#!/bin/sh
# Potrace 1.16, unchanged, as WebAssembly. Needs emcc (https://emscripten.org) on the PATH. Run in this folder.
set -e
tar xzf potrace-1.16.tar.gz -C "${TMPDIR:-/tmp}"
here=$PWD; cd "${TMPDIR:-/tmp}/potrace-1.16"
emconfigure ./configure --disable-shared --without-libpotrace --disable-dependency-tracking --disable-zlib
emmake make CFLAGS=-O2 LDFLAGS="-O2 -sMODULARIZE=1 -sEXPORT_ES6=1 -sINVOKE_RUN=0 -sEXPORTED_RUNTIME_METHODS=callMain,FS -sALLOW_MEMORY_GROWTH=1 -sENVIRONMENT=web,worker,node"
cp src/potrace.wasm COPYING "$here"; cp src/potrace "$here/potrace.mjs"
