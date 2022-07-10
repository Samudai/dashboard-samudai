const path = require('path');
const src = "src";
module.exports = {
  webpack: {
    alias: {
      '@': path.resolve(__dirname, src),
      '@images': path.resolve(__dirname, src, 'assets', 'images'),
      '@fonts': path.resolve(__dirname, src, 'assets', 'fonts'),
      '@media': path.resolve(__dirname, src, 'assets', 'media'),
      '@components': path.resolve(__dirname, src, 'components'),
      '@hooks': path.resolve(__dirname, src, 'hooks'),
      '@pages': path.resolve(__dirname, src, 'pages'),
      '@styles': path.resolve(__dirname, src, 'scss'),
      '@store': path.resolve(__dirname, src, 'store'), 
      '@ui': path.resolve(__dirname, src, 'UI'),
    },
  },
};
