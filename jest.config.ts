/** @jest-config-loader ts-node */
import type {Config} from "jest";

const config: Config = {
  clearMocks: true,
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/src/__tests__/**/*.test.ts"],
  moduleNameMapper: {
    "\\.(css|sass|scss)$": "<rootDir>/jest/styleMock.ts"
  }
};

export default config;
