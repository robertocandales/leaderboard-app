const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

module.exports = [
  { ignores: ['node_modules/', '.expo/', 'dist/', 'web-build/', 'babel.config.js', '*.config.js'] },
  ...expoConfig,
  prettierConfig,
];
