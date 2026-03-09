module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/*.test.js', '**/*.test.jsx'],
  moduleFileExtensions: ['js', 'jsx'],
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(unified|remark-parse|remark-prism|vfile|trim-lines|bail|remark-regex|trim-newlines)/)',
  ],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
