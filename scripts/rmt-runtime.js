'use strict';

const path = require('node:path');
const esbuild = require('esbuild');

/**
 * Hexo generator plugin that bundles @railmapgen/rmg-runtime with the blog's
 * browser entry script in memory and emits `js/rmt-runtime.min.js` directly into
 * Hexo's output route.
 *
 * Design rationale:
 * - Emitting via Hexo's generator pipeline avoids pre-build scripts, keeps plain
 *   `hexo generate` / `hexo server` working out of the box, and avoids writing
 *   gitignored build artifacts into `themes/ares/source/js/`.
 * - The browser ESM entry and stub stay under `runtime/` instead of `scripts/`
 *   because Hexo auto-executes every script file placed inside `scripts/` as a
 *   CommonJS Node plugin on startup.
 */
hexo.extend.generator.register('rmt-runtime', async function () {
    const runtimeDir = path.resolve(hexo.base_dir, 'runtime');
    const result = await esbuild.build({
        entryPoints: [path.join(runtimeDir, 'rmt-runtime-entry.mjs')],
        bundle: true,
        format: 'iife',
        platform: 'browser',
        target: 'es2020',
        minify: true,
        write: false,
        alias: {
            i18next: path.join(runtimeDir, 'i18next-stub.mjs'),
        },
    });

    return {
        path: 'js/rmt-runtime.min.js',
        data: result.outputFiles[0].text,
    };
});
