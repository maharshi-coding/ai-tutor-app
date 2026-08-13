// Minimal react-native stub so pure logic modules can be unit-tested under a
// plain Node test environment without the full native runtime.
module.exports = {
  NativeModules: {
    SourceCode: {scriptURL: ''},
  },
  Platform: {
    OS: 'android',
    select: objectByPlatform => objectByPlatform.android ?? objectByPlatform.default,
  },
};
