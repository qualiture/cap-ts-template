import type { SuiteConfiguration } from 'sap/ui/test/starter/config';
export default {
    name: 'QUnit test suite for the UI5 Application: my.namespace.cap_ts_template.ui5',
    defaults: {
        page: 'ui5://test-resources/my/namespace/cap_ts_template/ui5/Test.qunit.html?testsuite={suite}&test={name}',
        qunit: {
            version: 2,
        },
        sinon: {
            version: 4,
        },
        ui5: {
            language: 'EN',
            theme: 'sap_horizon',
        },
        coverage: {
            only: ['my/namespace/cap_ts_template/ui5/'],
            never: ['test-resources/my/namespace/cap_ts_template/ui5/'],
        },
        loader: {
            paths: {
                'my/namespace/cap_ts_template/ui5': '../',
            },
        },
    },
    tests: {
        'unit/unitTests': {
            title: 'Unit tests for my.namespace.cap_ts_template.ui5',
        },
        'integration/opaTests': {
            title: 'Integration tests for my.namespace.cap_ts_template.ui5',
        },
    },
} satisfies SuiteConfiguration;
