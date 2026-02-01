import BaseController from 'my/namespace/captstemplate/ui5/controller/BaseController';

QUnit.module('Sample BaseController controller test');

QUnit.test(
    'The BaseController controller class has a getOwnerComponent method',
    function (assert) {
        // as a very basic test example just check the presence of the "getOwnerComponent" method
        assert.strictEqual(typeof BaseController.prototype.getOwnerComponent, 'function');
    }
);
