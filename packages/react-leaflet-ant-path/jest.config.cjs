module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/src/**/*.test.ts"],
  transform: {"^.+\\.[jt]sx?$": ["babel-jest", {configFile: "../../.babelrc"}]},
  moduleNameMapper: {"^(\\.{1,2}/.*)\\.js$": "$1"},
};
