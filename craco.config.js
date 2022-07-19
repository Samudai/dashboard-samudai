const path = require('path');
const src = "src";

const includePath = (...segments) => path.resolve(__dirname, src, ...segments);

module.exports = {
  webpack: {
    alias: {
      'images': includePath('assets', 'images'),
      'fonts': includePath('assets', 'fonts'),
      'media': includePath('assets', 'media'),
      'components': includePath('components'),
      'hooks': includePath('hooks'),
      'pages': includePath('pages'),
      'styles': includePath('scss'),
      'store': includePath('store'), 
      'ui': includePath('UI'),
      'types': includePath('@types'),
      'utils': includePath('utils'),
      'root': includePath(),
    },
  },
};
