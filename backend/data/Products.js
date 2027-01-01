module.exports = {
	async executeAction(_action, { Quantity }, keys, request) {
		const [product] = await this.base.fetchEntries(keys, request);
		const changed = { ...product, Stock: product.Stock + Quantity };
		await this.base.updateEntry(keys, changed, request);
		return changed;
	}
};
