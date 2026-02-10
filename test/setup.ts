module.exports = () => {
    // Perform any global setup needed before tests run
    process.env.CDS_TYPESCRIPT = 'true';

    console.info('Global setup for tests completed.');
};
