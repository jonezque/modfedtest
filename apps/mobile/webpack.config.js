const createExpoWebpackConfigAsync = require('@expo/webpack-config');
const path = require('path');
const { container } = require('webpack');

const { ModuleFederationPlugin } = container;

function packageRoot(packageName) {
  return path.dirname(require.resolve(`${packageName}/package.json`));
}

module.exports = async function webpackConfig(env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);

  config.output.publicPath = 'auto';
  config.output.uniqueName = 'mobileApp';
  config.resolve = {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias ?? {}),
      'css-in-js-utils': packageRoot('css-in-js-utils'),
      fbjs: packageRoot('fbjs'),
      'inline-style-prefixer': packageRoot('inline-style-prefixer'),
      'postcss-value-parser': require.resolve('postcss-value-parser'),
      styleq: packageRoot('styleq'),
    },
  };

  config.devServer = {
    ...config.devServer,
    headers: {
      ...(config.devServer?.headers ?? {}),
      'Access-Control-Allow-Origin': '*',
    },
  };

  config.plugins.push(
    new ModuleFederationPlugin({
      name: 'mobileApp',
      filename: 'remoteEntry.js',
      exposes: {
        './FederatedQuoteBuilder': './src/modules/index.ts',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: false,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: false,
        },
        'react-native-web': {
          singleton: true,
          requiredVersion: false,
        },
      },
    })
  );

  return config;
};