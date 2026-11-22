// The app imports the website's shared types (src/lib/types.ts) through the @site alias in tsconfig.json.
// Metro only bundles files inside watched folders, so watch just that folder, not the whole repo.
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.watchFolders = [...(config.watchFolders ?? []), path.resolve(__dirname, '../src/lib')];

module.exports = config;
