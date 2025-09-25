module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    '@babel/plugin-transform-export-namespace-from',
    ['@babel/plugin-proposal-decorators', { version: 'legacy' }],
    ['react-native-unistyles/plugin', { root: 'src' }],
  ],
};
