sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/routing/History",
	"sap/ui/model/json/JSONModel"
], (Controller, History, JSONModel) => {
	"use strict";

	return Controller.extend("abnamo.demo.controller.App", {
		onInit() {
			const page = new JSONModel({ home: true });
			this.getView().setModel(page, "page");

			this.router = this.getOwnerComponent().getRouter();
			this.router.attachRouteMatched((event) => page.setProperty("/home", event.getParameter("name") === "home"));
			this.router.attachTitleChanged((event) => page.setProperty("/title", event.getParameter("title")));
		},

		onBack() {
			if (History.getInstance().getPreviousHash() === undefined) {
				this.router.navTo("home", {}, true);
			} else {
				window.history.back();
			}
		}
	});
});
