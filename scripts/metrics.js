const fs = require('fs');
const path = require('path');

const { config, root } = require('./build');
const contract = require('./public-variables.json');

const css = fs.readFileSync(path.join(root, config.buildFile), 'utf8');
const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
const selectors = withoutComments
    .split('{')
    .slice(0, -1)
    .map((part) => part.slice(part.lastIndexOf('}') + 1).trim())
    .filter((part) => part && !part.startsWith('@'));
const generatedClasses = new Set(
    [...css.matchAll(/\.[a-zA-Z][a-zA-Z0-9-]*__[a-zA-Z0-9_-]+/g)].map((match) => match[0]),
);

const report = {
    generatedAt: new Date().toISOString(),
    buildBytes: Buffer.byteLength(css),
    buildLines: css.split(/\r?\n/).length,
    selectorBlocks: selectors.length,
    importantDeclarations: (css.match(/!important/g) || []).length,
    customPropertyDeclarations: (css.match(/--[a-zA-Z0-9-]+\s*:/g) || []).length,
    contractedPublicVariables: contract.variables.length,
    generatedDiscordClasses: generatedClasses.size,
};

console.log(JSON.stringify(report, null, 2));
