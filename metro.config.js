const { getDefaultConfig } = require('expo/metro-config');
const { withNativewind } = require('nativewind/metro');
const { withReactNativeCSS } = require('react-native-css/metro');

const config = getDefaultConfig(__dirname);

module.exports = withNativewind(withReactNativeCSS(config), { inlineRem: 16 });
