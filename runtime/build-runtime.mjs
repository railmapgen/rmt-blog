import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

await esbuild.build({
    entryPoints: [path.resolve(__dirname, 'rmt-runtime-entry.mjs')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    outfile: path.resolve(rootDir, 'themes/ares/source/js/rmt-runtime.min.js'),
    alias: {
        i18next: path.resolve(__dirname, 'i18next-stub.mjs'),
    },
});
