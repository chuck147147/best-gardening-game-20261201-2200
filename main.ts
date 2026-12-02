import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const project = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyDeliverable(source: string, target: string): void {
  mkdirSync(target, { recursive: true });
  cpSync(join(project, source), join(target, source), { recursive: true });
}

function assertScreenshotSet(): void {
  const directory = join(project, 'screenshots');
  const shots = readdirSync(directory).filter((name) => !name.startsWith('.')).sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`Expected three or four game screenshots; found ${shots.length}.`);
  }
  for (const name of shots) {
    const image = statSync(join(directory, name));
    if (!image.isFile() || image.size > 262144 || !/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
      throw new Error(`Screenshot does not meet the make.fun image limits: ${name}`);
    }
  }
}

function build(): void {
  assertScreenshotSet();
  mkdirSync(output, { recursive: true });
  copyDeliverable('game', output);
  copyDeliverable('screenshots', output);

  const caps: DossierCaps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };
  const dossier = buildDossier(output, caps);
  writeFileSync(join(output, 'dossier.json'), dossier);
}

build();
