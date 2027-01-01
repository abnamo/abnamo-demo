sap.ui.define([
	"sap/ui/core/UIComponent",
	"./model/Cart"
], (UIComponent, Cart) => {
	"use strict";

	return UIComponent.extend("abnamo.demo.shop.Component", {
		metadata: {
			manifest: "json",
			interfaces: ["sap.ui.core.IAsyncContentCreation"]
		},

		init(...args) {
			UIComponent.prototype.init.apply(this, args);
			this.setModel(new Cart(), "cart");
			this.getRouter().initialize();
		}
	});
});
