sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
	"use strict";

	return Controller.extend("abnamo.demo.orders.controller.Order", {
		onInit() {
			this.getOwnerComponent().getRouter().getRoute("order").attachPatternMatched((event) => {
				const { id } = event.getParameter("arguments");
				this.getView().bindElement(`/Orders('${id}')`);
			});
		},

		onAction(name) {
			const order = this.getView().getBindingContext();
			return order.getModel().bindContext(`shop.${name}(...)`, order).invoke();
		}
	});
});
