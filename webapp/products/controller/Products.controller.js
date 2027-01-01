sap.ui.define([
	"sap/m/MessageToast",
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], (MessageToast, Controller, Filter, FilterOperator) => {
	"use strict";

	const REORDER_QUANTITY = 10;
	const FILTERS = {
		all: [],
		plenty: new Filter("Stock", FilterOperator.GE, 10),
		low: new Filter("Stock", FilterOperator.BT, 1, 9),
		none: new Filter("Stock", FilterOperator.EQ, 0)
	};

	return Controller.extend("abnamo.demo.products.controller.Products", {
		onInit() {
			const component = this.getOwnerComponent();
			component.getRouter().getRoute("products").attachPatternMatched(() => component.getModel().refresh());
		},

		onFilter(event) {
			this.byId("products").getBinding("items").filter(FILTERS[event.getParameter("key")]);
		},

		onSelectionChange() {
			this.byId("reorder").setEnabled(this.byId("products").getSelectedItems().length > 0);
		},

		async onReorder() {
			const table = this.byId("products");
			const model = this.getView().getModel();
			const products = table.getSelectedContexts();
			await Promise.all(products.map((product) => model
				.bindContext("shop.Reorder(...)", product)
				.setParameter("Quantity", REORDER_QUANTITY)
				.invoke()));
			table.removeSelections(true);
			this.onSelectionChange();
			model.refresh();
			MessageToast.show(this.getView().getModel("i18n").getResourceBundle().getText("reordered", [REORDER_QUANTITY]));
		}
	});
});
