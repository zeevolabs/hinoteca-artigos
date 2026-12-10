// Avisa o IndexNow (Bing e parceiros) sobre artigos alterados. A chave precisa estar no ar em public/.
// Uso: node scripts/indexnow-ping.mjs <commit-base | url...> [--dry-run]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const HOST = 'artigos.hinoteca.com.br';
const KEY = '52dd91b9971bd224b73785aa53a6dcd6';

const dryRun = process.argv.includes('--dry-run');
const args = process.argv.slice(2).filter((a) => a !== '--dry-run');

function changedSince(base) {
  const files = execFileSync('git', ['diff', '--name-only', '--no-renames', base, 'HEAD', '--', 'src/content/blog'], { encoding: 'utf8' })
    .split('\n')
    .filter((f) => f.endsWith('.md'))
    // apagado também é avisado; rascunho não
    .filter((f) => !existsSync(f) || !/^draft:\s*true/m.test(readFileSync(f, 'utf8')));
  const urls = files.map((f) => `https://${HOST}/${f.replace(/^src\/content\/blog\/|\.md$/g, '')}/`);
  return urls.length ? [`https://${HOST}/`, ...urls] : [];
}

const urlList = args[0]?.startsWith('http') ? args : changedSince(args[0] ?? 'HEAD~1');

if (!urlList.length) console.log('IndexNow: nenhum artigo alterado.');
else if (dryRun) console.log(urlList.join('\n'));
else {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow: ${urlList.length} URL(s), HTTP ${res.status}`);
  if (!res.ok) process.exit(1);
}
