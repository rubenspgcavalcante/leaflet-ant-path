/** @jest-config-loader ts-node */
import type {Config} from "jest";

const config: Config = {
  clearMocks: true,
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/src/__tests__/**/*.test.ts"],
  transform: {"^.+\\.[jt]sx?$": ["babel-jest", {configFile: "../../.babelrc"}]},
  moduleNameMapper: {
    "^leaflet$": "<rootDir>/../../node_modules/leaflet-v1",
    "\\.css$": "<rootDir>/jest/styleMock.ts"
  }
};

export default config;
