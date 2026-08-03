const fs = require('fs');
const path = require('path');

const { config, root, srcDir } = require('./build');
const contract = require('./public-variables.json');

let failures = 0;

function pass(message) {
    console.log(`PASS ${message}`);
}

function fail(message) {
    failures += 1;
    console.error(`FAIL ${message}`);
}

function read(relativePath) {
    return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function expectedBuild() {
    return config.sourceFiles
        .map((file) => `/* ${file} */\n${fs.readFileSync(path.join(srcDir, file), 'utf8')}\n`)
        .join('');
}

function checkBuild() {
    const expected = expectedBuild();
    const actual = read(config.buildFile);
    expected === actual
        ? pass(`${config.buildFile} matches configured sources`)
        : fail(`${config.buildFile} is stale; run npm run build`);
}

function stripComments(css) {
    return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function checkCssFile(relativePath) {
    const css = stripComments(read(relativePath));
    let braces = 0;
    let parentheses = 0;
    for (const char of css) {
        if (char === '{') braces += 1;
        if (char === '}') braces -= 1;
        if (char === '(') parentheses += 1;
        if (char === ')') parentheses -= 1;
        if (braces < 0 || parentheses < 0) break;
    }
    if (braces !== 0 || parentheses !== 0) {
        fail(`${relativePath} has unbalanced braces or parentheses`);
        return;
    }
    pass(`${relativePath} has balanced syntax delimiters`);
}

function checkSourceInventory() {
    const discovered = fs.readdirSync(srcDir)
        .filter((file) => file.endsWith('.css'))
        .sort();
    const configured = [...config.sourceFiles].sort();
    JSON.stringify(discovered) === JSON.stringify(configured)
        ? pass('source inventory matches scripts/theme.config.js')
        : fail('source inventory differs from scripts/theme.config.js');
}

function checkPublicVariables() {
    const css = read(contract.theme);
    const declared = new Set(
        [...css.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map((match) => match[1]),
    );
    const missing = contract.variables.filter((variable) => !declared.has(variable));
    const duplicates = contract.variables.filter(
        (variable, index, variables) => variables.indexOf(variable) !== index,
    );
    if (missing.length) fail(`public variables missing from ${contract.theme}: ${missing.join(', ')}`);
    else pass(`${contract.variables.length} contracted public variables are declared`);
    if (duplicates.length) fail(`duplicate variables in contract: ${duplicates.join(', ')}`);
    else pass('public variable contract contains no duplicates');
}

function checkImports() {
    const theme = read(config.baseFile);
    const count = theme.split(config.buildImport).length - 1;
    count === 1
        ? pass(`${config.baseFile} contains exactly one configured build import`)
        : fail(`${config.baseFile} contains ${count} configured build imports`);
}

checkBuild();
if (!process.argv.includes('--build-only')) {
    checkSourceInventory();
    checkImports();
    checkPublicVariables();
    for (const file of config.sourceFiles) checkCssFile(`src/${file}`);
    checkCssFile(config.baseFile);
}

if (failures) {
    console.error(`\n${failures} check(s) failed.`);
    process.exit(1);
}
console.log('\nAll checks passed.');
