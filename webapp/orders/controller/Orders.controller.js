sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], (Controller, Filter, FilterOperator) => {
	"use strict";

	return Controller.extend("abnamo.demo.orders.controller.Orders", {
		onInit() {
			const component = this.getOwnerComponent();
			component.getRouter().getRoute("orders").attachPatternMatched(() => component.getModel().refresh());
		},

		onSearch(event) {
			const byCustomer = new Filter({
				path: "Customer",
				operator: FilterOperator.Contains,
				value1: event.getParameter("query"),
				caseSensitive: false
			});
			this.byId("orders").getBinding("items").filter(byCustomer);
		},

		onOrder(event) {
			const id = event.getSource().getBindingContext().getProperty("ID");
			this.getOwnerComponent().getRouter().navTo("order", { id });
		}
	});
});
