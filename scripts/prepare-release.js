const fs = require('fs');
const path = require('path');

const { config, root } = require('./build');

const tag = process.argv[2];
if (!/^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(tag || '')) {
    console.error('Usage: node scripts/prepare-release.js vMAJOR.MINOR.PATCH');
    process.exit(1);
}

const releaseDir = path.join(root, 'release');
fs.mkdirSync(releaseDir, { recursive: true });

const sourceTheme = fs.readFileSync(path.join(root, config.baseFile), 'utf8');
const stableImport = config.buildImport.replace('/main/', `/${tag}/`);
const stableTheme = sourceTheme.replace(config.buildImport, stableImport);
if (stableTheme === sourceTheme) {
    throw new Error('Configured edge import was not found in the theme file.');
}

fs.copyFileSync(path.join(root, config.buildFile), path.join(releaseDir, 'shellcord.css'));
fs.writeFileSync(path.join(releaseDir, 'shellcord.theme.css'), stableTheme);
console.log(`Prepared stable assets for ${tag} in release/`);
