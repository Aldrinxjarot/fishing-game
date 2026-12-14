// Dawnlight Pier hand-in program (Node 22, standard library only).
// Copies this repository's game/ and screenshots/ into the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes
// dossier.json with the kit's vendored buildDossier, so the judge receives
// exactly the static game plus its screenshots and summary.
//
// Safety: the output directory itself is never removed (in the grader it may
// be a bind mount with a read-only parent). Only the contents of the game/
// and screenshots/ subdirectories we own are cleared before copying, and a
// chmod guard tolerates read-only files left by an earlier run.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Remove every entry inside `dir` (never `dir` itself), tolerating read-only leftovers. */
function clearContents(dir: string): void {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    try {
      rmSync(path, { recursive: true, force: true });
    } catch {
      try { chmodSync(path, 0o755); } catch { /* best effort */ }
      rmSync(path, { recursive: true, force: true });
    }
  }
}

mkdirSync(out, { recursive: true });
for (const part of ['game', 'screenshots']) {
  const dest = join(out, part);
  mkdirSync(dest, { recursive: true });
  clearContents(dest);
  const src = join(here, part);
  if (existsSync(src)) cpSync(src, dest, { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB, game/ at most 993
// entries and 48 MiB, no path under game/ over 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
