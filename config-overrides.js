const webpack = require('webpack');
const path = require('path');
const { alias, configPaths } = require('react-app-rewire-alias')
const aliasMap = configPaths('./tsconfig.paths.json')

module.exports = function override(config) {
  const fallback = config.resolve.fallback || {};
  Object.assign(fallback, {
    "crypto": require.resolve("crypto-browserify"),
    "stream": false,
    "assert": require.resolve("assert"),
    "http": require.resolve("stream-http"),
    "https": require.resolve("https-browserify"),
    "os": require.resolve("os-browserify"),
    "url": require.resolve("url")
  })
  config.resolve.fallback = fallback;
  // const alias = config.resolve.alias || {};
  // Object.assign(alias, {
  // 'images': path.resolve(__dirname, 'src/assets/images'),
  // 'fonts': path.resolve(__dirname, 'src/assets/fonts'),
  // 'media': path.resolve(__dirname, 'src/assets/media'),
  // 'components': path.resolve(__dirname, 'src/components'),
  // 'hooks': path.resolve(__dirname, 'src/hooks'),
  // 'pages': path.resolve(__dirname, 'src/pages'),
  // 'styles': path.resolve(__dirname, 'src/scss'),
  // 'store': path.resolve(__dirname, 'src/store'),
  // 'ui': path.resolve(__dirname, 'src/UI'),
  // 'types': path.resolve(__dirname, 'src/@types'),
  // 'utils': path.resolve(__dirname, 'src/utils'),
  // 'root': path.resolve('', 'src')
  // })
  // config.resolve.alias = alias;
  config.plugins = (config.plugins || []).concat([
    new webpack.ProvidePlugin({
      process: 'process/browser',
      Buffer: ['buffer', 'Buffer']
    })
  ])
  return config;
}
module.exports = alias(aliasMap)