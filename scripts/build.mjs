#!/usr/bin/env node
/** Build client.js from the single source of truth: captions.json. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PACKAGE_NAME = 'dsh-human-captions';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export function renderClient(pack) {
  const pretty = JSON.stringify(pack, null, 2).split('\n')
    .map((line, index) => index === 0 ? line : '    ' + line)
    .join('\n');
  return [
    '/**',
    ' * Русский по-человечески — locale-only captions for DeepSeek Harness.',
    ' * Generated from captions.json by scripts/build.mjs. Do not edit client.js by hand.',
    ' */',
    'window.__ModuleLoader__.load({',
    `  id: '${PACKAGE_NAME}',`,
    '  factory() {',
    `    const PACK = ${pretty};`,
    '    const LOCALE_ID = PACK.locale.id;',
    '',
    '    function apply(ctx) {',
    '      ctx.effect(() => {',
    '        const disposers = [];',
    '        try {',
    '          disposers.push(ctx.locale.addLanguage(PACK.locale));',
    '          for (const [namespace, dictionary] of Object.entries(PACK.namespaces)) {',
    '            disposers.push(ctx.locale.register(namespace, LOCALE_ID, dictionary));',
    '          }',
    '        } catch (error) {',
    '          for (const dispose of disposers.reverse()) dispose();',
    '          throw error;',
    '        }',
    '        return () => {',
    '          for (const dispose of disposers.reverse()) dispose();',
    '        };',
    "      }, 'human-captions: russian language pack');",
    '    }',
    '',
    "    return { inject: ['locale'], apply };",
    '  },',
    '});',
    '',
  ].join('\n');
}

function main() {
  const pack = JSON.parse(readFileSync(join(ROOT, 'captions.json'), 'utf8'));
  writeFileSync(join(ROOT, 'client.js'), renderClient(pack), 'utf8');
  const total = Object.values(pack.namespaces).reduce((sum, dictionary) => sum + Object.keys(dictionary).length, 0);
  console.log(`Built client.js for ${PACKAGE_NAME}: ${total} captions in ${Object.keys(pack.namespaces).length} namespaces.`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
