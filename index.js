import {
  defineConfig,
} from '@eslint/config-helpers';

import jsonFiles from 'eslint-plugin-json-files';
import node from 'eslint-plugin-n';
import sane from 'eslint-config-sane';

export default defineConfig([
  node.configs['flat/recommended-module'],
  sane,
  {
    files: [
      '**/*.js',
      '**/*.cjs',
      '**/*.mjs',
    ],
    rules: {
      'strict': 'error',
      'n/prefer-node-protocol': 'error',
    },
  },
  {
    files: [
      'package.json',
    ],
    plugins: {
      'json-files': jsonFiles,
    },
    processor: 'json-files/json',
    rules: {
      'json-files/eol-last': [2],
      'json-files/require-engines': [2],
      'json-files/require-license': [2],
      'json-files/require-unique-dependency-names': [2],
      'json-files/restrict-ranges': [2, {
        pinUnstable: true,
      }],
      'json-files/sort-package-json': [2],
    },
  },
]);
