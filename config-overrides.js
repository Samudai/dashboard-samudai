const { alias } = require('react-app-rewire-alias');
const path = require('path');

const src = 'src';

const sassLoader = (config) => {
  console.log('override')
  let loaders = config.module.rules[1].oneOf;
  loaders.splice(loaders.length - 1, 0, {
    test: /\.s[ac]ss$/,
    use: ['style-loader', 'css-loader', 'sass-loader']
  });
  return config; 
}

module.exports = function override(config) {
  alias({
    '@': path.resolve(__dirname, src),
    '@images': path.resolve(__dirname, src, 'assets', 'images'),
    '@fonts': path.resolve(__dirname, src, 'assets', 'fonts'),
    '@media': path.resolve(__dirname, src, 'assets', 'media'),
    '@components': path.resolve(__dirname, src, 'components'),
    '@hooks': path.resolve(__dirname, src, 'hooks'),
    '@pages': path.resolve(__dirname, src, 'pages'),
    '@styles': path.resolve(__dirname, src, 'scss'),
    '@ui': path.resolve(__dirname, src, 'UI'),
  })(config);

  sassLoader(config);

  return config;
};
