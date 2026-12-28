const appWebpack = require('../webpack.config.js')

const appConfig = appWebpack();

module.exports = ({config}) => {
  config.resolve = appConfig.resolve;
  config.module.rules = [...config.module.rules, ...appConfig.module.rules];
  config.plugins = [...config.plugins, ...appConfig.plugins];
  config.resolveLoader = appConfig.resolveLoader;
  return config;
}