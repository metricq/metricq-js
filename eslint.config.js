const globals = require('globals')
const prettier = require('eslint-config-prettier')

module.exports = [
  {
    files: ['packages/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  prettier,
]
