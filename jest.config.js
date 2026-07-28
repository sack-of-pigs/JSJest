module.exports = {
    collectCoverageFrom: [
        "**/*.{js,jsx}",
    ],
    coveragePathIgnorePatterns: [
        '/node_modules/',
        '/coverage/',
        '/test/',
        '/jest.config.js',
    ],
    coverageThreshold: {
        branches: 100,
        functions: 100,
        lines: 100,
    },
};