// Lantern Market at Dusk — Spot the Difference (make.fun program/v1 entry).
// Copies game/ and screenshots/ from beside this file into $MAKEFUN_OUTPUT_DIR
// (default /output) and writes dossier.json via the vendored make.fun library.
// Paths resolve relative to this script, never process.cwd(), so the grader can
// run it from any working directory. The output dir is never deleted — only
// created and written into, since the grader mounts it read-write but not owned.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Deterministic output: buildDossier reads only the copied tree, so repeated
// runs from any cwd produce byte-identical dossier.json.
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Lantern Market at Dusk: game/, screenshots/ and dossier.json ->', out);
