// What the server does when someone orders: number, date, prices and total are its own, and the stock goes down.
const STATUS_AFTER = { Ship: "Shipped", ConfirmPayment: "Paid" };

module.exports = {
	async addEntry(order, request) {
		const products = await this.base.getEntityInterface("Products");
		const orderItems = await this.base.getEntityInterface("OrderItems");

		const items = [];
		for (const { ProductID, Quantity } of order.Items) {
			const [product] = await products.fetchEntries({ ID: ProductID }, request);
			if (Quantity > product.Stock) {
				const message = `Only ${product.Stock} units of ${product.Name} are in stock`;
				this.throwError(message, 400, { error: { code: "STOCK", message } });
			}
			items.push({ product, Quantity });
		}

		const orders = await this.base.getAllEntries(request);
		delete order.Items;
		Object.assign(order, {
			ID: String(Math.max(...orders.map(({ ID }) => Number(ID))) + 1),
			OrderDate: new Date().toISOString().slice(0, 10),
			Status: "New",
			Total: items.reduce((sum, { product, Quantity }) => sum + Quantity * product.Price, 0).toFixed(2),
			Currency: items[0].product.Currency
		});
		await this.base.addEntry(order, request);

		for (const { product, Quantity } of items) {
			const { ID, Price, Currency, Stock } = product;
			await orderItems.addEntry({ OrderID: order.ID, ProductID: ID, Quantity, Price, Currency }, request);
			await products.updateEntry({ ID }, { ...product, Stock: Stock - Quantity }, {}, request);
		}
	},

	async executeAction({ name }, _parameters, keys, request) {
		const [order] = await this.base.fetchEntries(keys, request);
		const changed = { ...order, Status: STATUS_AFTER[name] };
		await this.base.updateEntry(keys, changed, request);
		return changed;
	}
};
