/**
 * Price Service
 * Single Responsibility: Mengelola harga cryptocurrency
 * Observer Pattern: Notify observers on price changes
 */
class PriceService {
    constructor(initialPrices = {}) {
        this.prices = { ...initialPrices };
        this.observers = [];
    }

    subscribe(observer) {
        if (typeof observer.onPriceUpdate === 'function') {
            this.observers.push(observer);
        } else {
            console.warn('Observer must have onPriceUpdate method');
        }
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    notifyObservers(symbol, oldPrice, newPrice) {
        this.observers.forEach(observer => {
            try {
                observer.onPriceUpdate(symbol, oldPrice, newPrice);
            } catch (error) {
                console.error('Error notifying observer:', error);
            }
        });
    }

    getPrice(symbol) {
        return this.prices[symbol] || 0;
    }

    getAllPrices() {
        return { ...this.prices };
    }

    updatePrice(symbol, newPrice) {
        const oldPrice = this.prices[symbol] || 0;
        this.prices[symbol] = newPrice;
        
        if (oldPrice !== newPrice) {
            this.notifyObservers(symbol, oldPrice, newPrice);
        }
    }

    updatePrices(priceMap) {
        for (const [symbol, price] of Object.entries(priceMap)) {
            this.updatePrice(symbol, price);
        }
    }

    simulatePriceUpdate() {
        // Simulate random price changes
        for (const symbol in this.prices) {
            const change = (Math.random() - 0.5) * 0.02; // ±1% change
            const newPrice = this.prices[symbol] * (1 + change);
            this.updatePrice(symbol, newPrice);
        }
    }
}
