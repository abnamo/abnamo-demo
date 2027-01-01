sap.ui.define(["sap/ui/model/json/JSONModel"], (JSONModel) => {
	"use strict";

	return JSONModel.extend("abnamo.demo.shop.model.Cart", {
		constructor: function () { // eslint-disable-line object-shorthand -- UI5 calls it with new
			JSONModel.call(this);
			this.clear();
		},

		clear() {
			this.setData({ items: [], count: 0, total: 0, delivery: {} });
		},

		add({ ID, Name, Price, Currency }) {
			const items = this.getProperty("/items");
			const item = items.find(({ ProductID }) => ProductID === ID);
			if (item) {
				item.Quantity += 1;
			} else {
				items.push({ ProductID: ID, Name, Price, Currency, Quantity: 1 });
			}
			this.setItems(items);
		},

		remove(item) {
			this.setItems(this.getProperty("/items").filter((other) => other !== item));
		},

		setItems(items) {
			this.setProperty("/items", items);
			this.setProperty("/count", items.reduce((sum, { Quantity }) => sum + Quantity, 0));
			this.setProperty("/total", items.reduce((sum, { Quantity, Price }) => sum + Quantity * Price, 0));
			this.refresh();
		},

		getOrder() {
			const Items = this.getProperty("/items").map(({ ProductID, Quantity }) => ({ ProductID, Quantity }));
			return { ...this.getProperty("/delivery"), Items };
		}
	});
});
