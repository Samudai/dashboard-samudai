const path = require('path');
const sassResourcesLoader = require("craco-sass-resources-loader");
const src = 'src';

const includePath = (...segments) => path.resolve(__dirname, src, ...segments);

module.exports = {
  plugins: [
    {
      plugin: sassResourcesLoader,
      options: {
        resources: [
          './src/scss/mixins.scss',
          './src/scss/vars.scss',
        ]
      }
    }
  ],
  webpack: {
    configure: (config, { env }) => {
      config.resolve['alias'] = {
        images: includePath('assets', 'images'),
        fonts: includePath('assets', 'fonts'),
        media: includePath('assets', 'media'),
        components: includePath('components'),
        hooks: includePath('hooks'),
        pages: includePath('pages'),
        styles: includePath('scss'),
        store: includePath('store'),
        ui: includePath('UI'),
        types: includePath('@types'),
        utils: includePath('utils'),
        root: includePath(),
      };
      return config;
    },
  },
};
