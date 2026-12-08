// tokens/*.json (W3C DTCG) -> src/styles/tokens.css  (Style Dictionary)
// Порядок: Primitive + Semantic (:root) -> Dark (семантичний рівень) -> Component.
// Component-токени оголошені і на [data-theme], щоб вкладені теми перераховували посилання.
import StyleDictionary from 'style-dictionary';
import fs from 'node:fs';

const isCpw = (t) => t.path[0] === 'cpw';
const build = async ({ source, include = [], selector, filter, name }) => {
  const sd = new StyleDictionary({
    include,
    source,
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: {
        transforms: ['attribute/cti', 'name/kebab'],
        buildPath: 'build/',
        files: [{ destination: name, format: 'css/variables', filter, options: { selector, outputReferences: true, showFileHeader: false } }],
      },
    },
  });
  await sd.buildAllPlatforms();
  return fs.readFileSync(`build/${name}`, 'utf8');
};

const base = await build({ source: ['tokens/tokens.json'], selector: ':root', filter: (t) => !isCpw(t), name: 'base.css' });
const dark = await build({
  include: ['tokens/tokens.json'], source: ['tokens/tokens.dark.json'], selector: '[data-theme="dark"]',
  filter: (t) => t.filePath.endsWith('tokens.dark.json'), name: 'dark.css',
});
const comp = await build({ source: ['tokens/tokens.json'], selector: ':root, [data-theme]', filter: isCpw, name: 'component.css' });

fs.mkdirSync('src/styles', { recursive: true });
fs.writeFileSync(
  'src/styles/tokens.css',
  `/* Згенеровано: npm run tokens (tokens/*.json -> Style Dictionary). Не редагувати вручну. */\n/* Primitive + Semantic */\n${base}\n/* Dark: лише семантичний рівень */\n${dark}\n/* Component */\n${comp}`,
);
console.log('tokens.css:', (fs.readFileSync('src/styles/tokens.css', 'utf8').match(/^\s+--/gm) || []).length, 'змінних');
