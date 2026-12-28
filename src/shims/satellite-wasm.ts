/**
 * Stands in for the WebAssembly builds of satellite.js, which are for bulk
 * propagation. The dashboard only uses the plain JavaScript functions. Bundling
 * the real builds adds about 600 kB, and the threaded one uses top-level await,
 * which turns off Rolldown's chunk merging for the whole site (557 files became
 * 949).
 */
export default function createSatelliteWasmModule(): never {
  throw new Error('satellite.js WebAssembly runtimes are not part of this build');
}
