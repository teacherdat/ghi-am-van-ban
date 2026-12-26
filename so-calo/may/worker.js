// Chạy bộ nhận ảnh (SigLIP 2, 4-bit) trong luồng riêng để màn hình không bị đứng.
import * as ort from './ort/ort.wasm.min.mjs';
let session = null;
async function init({ parts, wasm }) {
  const c = await caches.open('socalo-may-1');
  const get = async u => { const r = await c.match(u); if (!r) throw new Error('thieu-file'); return new Uint8Array(await r.arrayBuffer()); };
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmPaths = new URL('./ort/', import.meta.url).href;
  ort.env.wasm.wasmBinary = (await get(wasm)).buffer;
  const bufs = [];
  for (const p of parts) bufs.push(await get(p));
  const all = new Uint8Array(bufs.reduce((a, b) => a + b.length, 0));
  let o = 0;
  for (const b of bufs) { all.set(b, o); o += b.length; }
  session = await ort.InferenceSession.create(all, { executionProviders: ['wasm'] });
}
async function embed(rgba) {
  const n = 224 * 224, x = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) x[k * n + i] = rgba[i * 4 + k] / 127.5 - 1;
  const out = await session.run({ [session.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, 224, 224]) }, ['pooler_output']);
  const v = Float32Array.from(out.pooler_output.data);
  const len = Math.hypot(...v);
  return v.map(a => a / len);
}
self.onmessage = async e => {
  const { id, type, data } = e.data;
  try { self.postMessage({ id, ok: type === 'init' ? await init(data) : await embed(data) }); }
  catch (err) { self.postMessage({ id, err: String(err && err.message || err) }); }
};
