import BaseController from './BaseController';

/**
 * @namespace my.namespace.cap_ts_template.ui5.controller
 */
export default class App extends BaseController {
    public onInit(): void {
        // apply content density mode to root view
        this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());
    }
}
