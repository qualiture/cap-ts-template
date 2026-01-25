module.exports = {
    preset: 'ts-jest',
    globalSetup: './test/setup.ts',
    testEnvironment: 'node',
    testMatch: ['**/test/**/*.test.ts'],
    collectCoverageFrom: [
        "srv/**/*.ts"
    ]
};