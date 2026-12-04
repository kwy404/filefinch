// Fails when a translation of the website misses a key, has a different list
// length, an empty string or a forbidden character.
// Usage: node scripts/site/check-i18n.mjs
import { LANGS, STR, checkStrings } from './i18n.mjs';

const problems = checkStrings();
const count = (o) => (typeof o === 'string' ? 1 : Object.values(o).reduce((n, x) => n + count(x), 0));
if (problems.length) {
  console.error(`Translations: ${problems.length} problem(s)\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`Translations: ${LANGS.join(', ')} complete, ${count(STR.en)} strings each.`);
