import BaseComponent from 'sap/ui/core/UIComponent';
import { createDeviceModel } from './model/models';
import Device from 'sap/ui/Device';

/**
 * @namespace my.namespace.cap_ts_template.ui5
 */
export default class Component extends BaseComponent {
    public static metadata = {
        manifest: 'json',
        interfaces: ['sap.ui.core.IAsyncContentCreation'],
    };

    private contentDensityClass: string;

    public init(): void {
        // call the base component's init function
        super.init();

        // set the device model
        this.setModel(createDeviceModel(), 'device');

        // enable routing
        this.getRouter().initialize();
    }

    /**
     * This method can be called to determine whether the sapUiSizeCompact or sapUiSizeCozy
     * design mode class should be set, which influences the size appearance of some controls.
     * @public
     * @returns css class, either 'sapUiSizeCompact' or 'sapUiSizeCozy' - or an empty string if no css class should be set
     */
    public getContentDensityClass(): string {
        if (this.contentDensityClass === undefined) {
            // check whether FLP has already set the content density class; do nothing in this case
            // eslint-disable-next-line @sap-ux/fiori-tools/sap-browser-api-warning, @sap-ux/fiori-tools/sap-no-proprietary-browser-api
            if (document.body.classList.contains('sapUiSizeCozy') || document.body.classList.contains('sapUiSizeCompact')) {
                this.contentDensityClass = '';
            } else if (!Device.support.touch) {
                // apply "compact" mode if touch is not supported
                this.contentDensityClass = 'sapUiSizeCompact';
            } else {
                // "cozy" in case of touch support; default for most sap.m controls, but needed for desktop-first controls like sap.ui.table.Table
                this.contentDensityClass = 'sapUiSizeCozy';
            }
        }
        return this.contentDensityClass;
    }
}
