sap.ui.define([
	"sap/m/MessageToast",
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], (MessageToast, Controller, Filter, FilterOperator) => {
	"use strict";

	return Controller.extend("abnamo.demo.shop.controller.Products", {
		onSearch(event) {
			const byName = new Filter({
				path: "Name",
				operator: FilterOperator.Contains,
				value1: event.getParameter("query"),
				caseSensitive: false
			});
			this.byId("products").getBinding("items").filter(byName);
		},

		onAdd(event) {
			const product = event.getSource().getBindingContext().getObject();
			this.getView().getModel("cart").add(product);
			MessageToast.show(this.getView().getModel("i18n").getResourceBundle().getText("added", [product.Name]));
		},

		onCart() {
			this.getOwnerComponent().getRouter().navTo("cart");
		}
	});
});
