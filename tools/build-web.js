// Builds the game and copies the playable files into public/ for static hosts (Vercel).
import { execSync } from 'node:child_process';
import { rmSync, mkdirSync, cpSync } from 'node:fs';

execSync('npm run build', { stdio: 'inherit' });
rmSync('public', { recursive: true, force: true });
mkdirSync('public/dist', { recursive: true });
for (const f of ['index.html', 'style.css', 'dist/game.js']) cpSync(f, `public/${f}`);
console.log('public/ ready');
