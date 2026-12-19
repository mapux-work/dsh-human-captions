#!/usr/bin/env node
/** Dependency-free sanity checks for local development, npm and GitHub Actions. */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import { PACKAGE_NAME, renderClient } from './build.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (relative) => JSON.parse(readFileSync(join(ROOT, relative), 'utf8'));
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const pkg = readJson('package.json');
const pack = readJson('captions.json');
const locales = { en: readJson('locale/en.json'), ru: readJson('locale/ru.json') };
const client = readFileSync(join(ROOT, 'client.js'), 'utf8');

check(pkg.name === PACKAGE_NAME, 'package.json name must match PACKAGE_NAME');
check(pkg.license === 'MIT' && existsSync(join(ROOT, 'LICENSE')), 'MIT license text is missing');
check(pkg.dsh?.bundle?.patch === './cordis.patch.yml', 'bundle patch is not declared');
check(pkg.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-locale'), 'client must inject the locale package');
check(/^[a-z][a-z0-9-]*$/.test(pack.locale.id), 'locale id must be ASCII kebab-case');
check(pack.locale.fallback === 'ru', 'custom locale must inherit built-in ru');
check(typeof pack.locale.label === 'string' && pack.locale.label.trim().length > 0, 'language label is missing');

const expectedCounts = { chat: 11, conversation: 58, job: 11, skill: 2, trajectory: 1 };
let total = 0;
for (const [namespace, expected] of Object.entries(expectedCounts)) {
  const dictionary = pack.namespaces[namespace];
  const entries = Object.entries(dictionary ?? {});
  total += entries.length;
  check(entries.length === expected, `${namespace}: expected ${expected} captions, found ${entries.length}`);
  for (const [key, value] of entries) {
    check(typeof key === 'string' && key.length > 0, `${namespace}: empty key`);
    check(typeof value === 'string' && value.trim().length > 0, `${namespace}.${key}: empty value`);
  }
}
check(Object.keys(pack.namespaces).length === Object.keys(expectedCounts).length, 'unexpected namespace present');
check(total === 83, `expected 83 captions, found ${total}`);
check(pack.namespaces.chat?.['chat.deepDivingFor'] === 'Разбираюсь… {duration}', 'thinking timer template changed unexpectedly');
check(!JSON.stringify(pack).includes('Задерживаюсь'), 'an old anxious timer wording is still present');
check(pack.namespaces.conversation?.['ask.rowTitle'] === 'Уточняю', 'user-question row caption is missing');
check(!Object.hasOwn(pack.namespaces.conversation ?? {}, 'input.send'), 'send button must not be renamed');
check(pack.namespaces.conversation?.['tool.title.readJob'] === 'Читаю результаты', 'job output caption is missing');
check(pack.namespaces.conversation?.['tool.title.listJobs'] === 'Показываю задания', 'job list caption is missing');
check(pack.namespaces.conversation?.['tool.title.killJob'] === 'Останавливаю', 'job stop caption is missing');
check(pack.namespaces.job?.['status.running'] === 'В работе', 'running job status is missing');
check(pack.namespaces.job?.['terminal.running'] === 'В работе', 'running terminal-output status is missing');
check(pack.namespaces.job?.['output.gap'] === '… ранний вывод потерян …', 'dropped-output notice is missing');
check(pack.namespaces.job?.['output.error'] === 'живой поток вывода прерван: {error}', 'output-error notice is missing');
check(pack.namespaces.job?.['terminal.exitCode'] === 'код выхода {code}', 'exit-code label is missing');
check(pack.namespaces.job?.['terminal.expand'] === 'Показать ещё {n} строк', 'output-expand label is missing');
check(pack.namespaces.conversation?.['detail.status.running'] === 'В работе', 'tool result running badge is missing');
check(pack.namespaces.conversation?.['detail.status.completed'] === 'Готово', 'tool result completed badge is missing');
check(pack.namespaces.conversation?.['row.running'] === 'В работе', 'generic tool running status is missing');
check(pack.namespaces.conversation?.['bash.running'] === 'В работе', 'bash running status is missing');
check(pack.namespaces.conversation?.['terminal.running'] === 'В работе', 'terminal running status is missing');
check(pack.namespaces.conversation?.['details.running'] === 'В работе…', 'details running status is missing');
check(pack.namespaces.chat?.['command.running'] === 'Выполняю…', 'running command status is missing');
check(pack.namespaces.chat?.['command.done'] === 'Готово', 'completed command status is missing');
check(pack.namespaces.chat?.['row.running'] === 'Выполняю', 'chat accessibility running label is missing');
check(!JSON.stringify(pack).includes('бег'), 'old machine-translated running status is still present');
check(!JSON.stringify(pack).includes('объемы производства'), 'old machine-translated output notice is still present');

for (const lang of ['en', 'ru']) {
  const meta = locales[lang]?.meta;
  check(typeof meta?.title === 'string' && meta.title.length > 0, `${lang}: title missing`);
  check(typeof meta?.description === 'string' && meta.description.length > 0, `${lang}: description missing`);
}

const expectedClient = renderClient(pack);
check(client === expectedClient, 'client.js is out of date: run npm run build');
check(client.includes(`id: '${PACKAGE_NAME}'`), 'client module id must equal package name');
try {
  new Script(client, { filename: 'client.js' });
} catch (error) {
  failures.push(`client.js has a syntax error: ${error.message}`);
}

if (failures.length > 0) {
  console.error('Check failed:');
  for (const failure of failures) console.error('  - ' + failure);
  process.exit(1);
}
console.log(`OK: ${pkg.name}@${pkg.version}`);
console.log(`Captions: ${total} in ${Object.keys(expectedCounts).length} namespaces.`);
console.log('Manifest, locale metadata, timer/job captions and generated client.js are consistent.');
