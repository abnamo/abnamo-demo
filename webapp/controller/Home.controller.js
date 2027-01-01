sap.ui.define([
	"sap/ui/core/mvc/Controller"
], (Controller) => {
	"use strict";

	return Controller.extend("abnamo.demo.controller.Home", {
		onInit() {
			const component = this.getOwnerComponent();
			component.getRouter().getRoute("home").attachPatternMatched(() => component.getModel().refresh());
		},

		onApp(name) {
			this.getOwnerComponent().getRouter().navTo(name);
		}
	});
});
