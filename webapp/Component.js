sap.ui.define(["sap/ui/core/UIComponent"], (UIComponent) => {
	"use strict";

	return UIComponent.extend("abnamo.demo.Component", {
		metadata: {
			manifest: "json",
			interfaces: ["sap.ui.core.IAsyncContentCreation"]
		},

		init(...args) {
			UIComponent.prototype.init.apply(this, args);
			this.getRouter().initialize();
		}
	});
});
