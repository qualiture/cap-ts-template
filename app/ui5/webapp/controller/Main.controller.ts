import MessageBox from "sap/m/MessageBox";
import Controller from "sap/ui/core/mvc/Controller";
import ODataContextBinding from "sap/ui/model/odata/v4/ODataContextBinding";

/**
 * @namespace my.namespace.captstemplate.ui5.controller
 */
export default class Main extends Controller {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

    }

    public sayHello(): void {
		const ctx = this.getView().getModel().bindContext("/sayHello(...)") as ODataContextBinding;
		ctx.setParameter('name', 'SAPUI5 TypeScript User');

		ctx.invoke().then(() => {
			const response = ctx.getBoundContext()!.getObject() as { value: string };
			MessageBox.show(response.value);
		}).catch((error: any) => {
			MessageBox.show("Error calling sayHello: " + error.message);
		});
	}

}