import globals from 'globals';
import pluginJs from '@eslint/js';
import style from 'eslint-config-airbnb-base/rules/style';

export default [
  { files: ['**/*.js'], languageOptions: { sourceType: 'commonjs' } },
  { languageOptions: { globals: globals.browser } },
  pluginJs.configs.recommended, style,

];
