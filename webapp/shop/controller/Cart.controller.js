sap.ui.define([
	"sap/m/MessageBox",
	"sap/ui/core/Messaging",
	"sap/ui/core/mvc/Controller"
], (MessageBox, Messaging, Controller) => {
	"use strict";

	return Controller.extend("abnamo.demo.shop.controller.Cart", {
		onInit() {
			this.cart = this.getOwnerComponent().getModel("cart");
		},

		onQuantity() {
			this.cart.setItems(this.cart.getProperty("/items"));
		},

		onDelete(event) {
			this.cart.remove(event.getParameter("listItem").getBindingContext("cart").getObject());
		},

		onPlaceOrder() {
			const orders = this.getOwnerComponent().getModel().bindList("/Orders");
			orders.attachCreateCompleted((event) => {
				const order = event.getParameter("context");
				if (event.getParameter("success")) {
					this.onOrdered(order.getProperty("ID"));
				} else {
					MessageBox.error(Messaging.getMessageModel().getProperty("/0/message"));
					Messaging.removeAllMessages();
					order.delete(); // or UI5 sends it again with the next request
				}
			});
			orders.create(this.cart.getOrder());
		},

		onOrdered(id) {
			const component = this.getOwnerComponent();
			this.cart.clear();
			MessageBox.success(component.getModel("i18n").getResourceBundle().getText("ordered", [id]), {
				onClose: () => component.getRouter().navTo("products", {}, true)
			});
		}
	});
});
