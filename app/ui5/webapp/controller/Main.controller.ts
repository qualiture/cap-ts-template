import MessageBox from 'sap/m/MessageBox';
import Controller from 'sap/ui/core/mvc/Controller';
import ODataContextBinding from 'sap/ui/model/odata/v4/ODataContextBinding';

/**
 * @namespace my.namespace.cap_ts_template.ui5.controller
 */
export default class Main extends Controller {
    public onInit(): void {
        console.info('Main controller initialized');
    }

    public sayHello(): void {
        const ctx = this.getView().getModel().bindContext('/sayHello(...)') as ODataContextBinding;
        ctx.setParameter('name', 'SAPUI5 TypeScript User');

        ctx.invoke()
            .then(() => {
                const response = ctx.getBoundContext().getObject() as {
                    value: string;
                };
                MessageBox.show(response.value);
            })
            .catch((error: unknown) => {
                MessageBox.show('Error calling sayHello: ' + (error as Error).message);
            });
    }
}
