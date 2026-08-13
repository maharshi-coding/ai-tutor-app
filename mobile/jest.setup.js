// React Native defines the __DEV__ global at build time; provide it for tests
// so modules that branch on it (e.g. the API base-URL resolver) load cleanly.
global.__DEV__ = true;
