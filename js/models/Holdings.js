/**
 * Holdings Model
 * Single Responsibility: Mengelola kepemilikan cryptocurrency
 */
class Holdings {
    constructor() {
        this.holdings = {}; // { symbol: { amount, avgPrice } }
    }

    addHolding(symbol, amount, price) {
        if (!this.holdings[symbol]) {
            this.holdings[symbol] = { amount: 0, avgPrice: 0 };
        }

        const holding = this.holdings[symbol];
        const totalCost = (holding.amount * holding.avgPrice) + (amount * price);
        const totalAmount = holding.amount + amount;

        holding.amount = totalAmount;
        holding.avgPrice = totalAmount > 0 ? totalCost / totalAmount : 0;
    }

    removeHolding(symbol, amount) {
        if (!this.holdings[symbol]) {
            throw new Error(`No holdings found for ${symbol}`);
        }

        const holding = this.holdings[symbol];
        if (amount > holding.amount) {
            throw new Error(`Insufficient ${symbol} holdings`);
        }

        holding.amount -= amount;

        // Remove if amount is 0
        if (holding.amount === 0) {
            delete this.holdings[symbol];
        }
    }

    getHolding(symbol) {
        return this.holdings[symbol] || { amount: 0, avgPrice: 0 };
    }

    getAllHoldings() {
        return { ...this.holdings };
    }

    getTotalValue(priceMap) {
        let total = 0;
        for (const [symbol, holding] of Object.entries(this.holdings)) {
            const currentPrice = priceMap[symbol] || holding.avgPrice;
            total += holding.amount * currentPrice;
        }
        return total;
    }

    toJSON() {
        return this.holdings;
    }

    static fromJSON(data) {
        const holdings = new Holdings();
        holdings.holdings = data || {};
        return holdings;
    }
}
