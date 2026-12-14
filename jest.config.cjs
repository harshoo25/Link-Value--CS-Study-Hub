module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: {
    '\\.(css)$': '<rootDir>/src/__tests__/styleMock.js'
  },
  // lucide-react ships ES modules; Jest must transform them.
  transformIgnorePatterns: ['node_modules/(?!(lucide-react)/)'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}']
};
