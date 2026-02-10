import path from 'path';

/**
 * Converts absolute file paths to a relative path for ESLint
 *
 * @param {string[]} absolutePaths An array of absolute file paths
 * @returns {string} ESLint command with relative file paths
 */
const buildEslintCommand = (absolutePaths) => {
    const relativePaths = _getRelativePathsAsString(absolutePaths);
    return `eslint --fix ${relativePaths}`;
};

const buildUi5lintCommand = (absolutePaths) => {
    const relativePaths = _getRelativePathsAsString(absolutePaths, 'app/ui5');
    return `npm run ui5lint -w app/ui5 -- ${relativePaths}`;
};

const _getRelativePathsAsString = (absolutePaths, removePath) => {
    const cwd = process.cwd();
    return absolutePaths
        .map((file) => {
            const relativePath = path.relative(cwd, file);
            if (removePath && relativePath.startsWith(removePath)) {
                return relativePath.slice(removePath.length).replace(/^\//, '');
            }
            return relativePath;
        })
        .join(' ');
};

export default {
    '**/*.{ts,mjs}': [buildEslintCommand],
    '**/app/ui5/**/*.{ts,xml,yaml}': [buildUi5lintCommand],
    '*.{ts,js,mjs,xml,json,css,md,yaml}': ['prettier --write']
};
