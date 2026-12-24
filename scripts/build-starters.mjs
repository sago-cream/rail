import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

const cli = resolve(
    import.meta.dirname,
    '../packages/create-rail/bin/create-rail.mjs'
);

for (const flags of [
    ['--vite', '--query'],
    ['--next'],
    ['--next-server', '--styled', '--query'],
]) {
    test(flags.join(' '), (t) => {
        const root = mkdtempSync(join(tmpdir(), 'rail-build-'));
        t.after(() => rmSync(root, { recursive: true, force: true }));
        const cwd = join(root, 'app');
        execFileSync(
            process.execPath,
            [cli, cwd, '--bun', '--noRepo', ...flags],
            { stdio: ['ignore', 'inherit', 'inherit'] }
        );
        execFileSync('bun', ['run', 'check'], { cwd, stdio: 'inherit' });
        // Next rewrites next-env.d.ts during the first build.
        if (flags[0] !== '--vite') {
            execFileSync('bun', ['run', 'check'], { cwd, stdio: 'inherit' });
        }
    });
}
