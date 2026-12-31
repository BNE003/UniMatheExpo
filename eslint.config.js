// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // src/visuals/lessons ist aus Swift übersetzt (npm run port-visuals)
    ignores: ['dist/*', 'src/visuals/lessons/*'],
  },
]);
