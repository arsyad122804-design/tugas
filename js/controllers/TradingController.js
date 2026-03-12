/**
 * Trading Controller
 * Single Responsibility: Mengkoordinasikan trading operations
 * Dependency Inversion: Depends on abstractions
 */
class TradingController {
    constructor(portfolioService, priceService, portfolioView, holdingsView = null) {
        this.portfolioService = portfolioService;
        this.priceService = priceService;
        this.portfolioView = portfolioView;
        this.holdingsView = holdingsView;

        // Subscribe to price updates
        this.priceService.subscribe(this);

        // Initial render
        this.updateView(false);
    }

    buy(symbol, amount) {
        const price = this.priceService.getPrice(symbol);
        const result = this.portfolioService.buy(symbol, amount, price);

        if (result.success) {
            this.updateView(true);
            this.portfolioView.showSuccess(result.message);
        } else {
            this.portfolioView.showError(result.message);
        }

        return result;
    }

    sell(symbol, amount) {
        const price = this.priceService.getPrice(symbol);
        const result = this.portfolioService.sell(symbol, amount, price);

        if (result.success) {
            this.updateView(true);
            this.portfolioView.showSuccess(result.message);
        } else {
            this.portfolioView.showError(result.message);
        }

        return result;
    }

    deposit(amount, paymentMethod) {
        const result = this.portfolioService.deposit(amount, paymentMethod);

        if (result.success) {
            this.updateView(true);
            this.portfolioView.showSuccess(result.message);
        } else {
            this.portfolioView.showError(result.message);
        }

        return result;
    }

    withdraw(amount, paymentMethod) {
        const result = this.portfolioService.withdraw(amount, paymentMethod);

        if (result.success) {
            this.updateView(true);
            this.portfolioView.showSuccess(result.message);
        } else {
            this.portfolioView.showError(result.message);
        }

        return result;
    }

    getPortfolio() {
        return this.portfolioService.getPortfolio();
    }

    getHoldings() {
        return this.portfolioService.getHoldings();
    }

    getHolding(symbol) {
        return this.portfolioService.getHolding(symbol);
    }

    // Observer pattern callback
    onPriceUpdate(symbol, oldPrice, newPrice) {
        // Update invested amount based on new prices
        const priceMap = this.priceService.getAllPrices();
        this.portfolioService.updateInvestedAmount(priceMap);
        this.updateView(false); // No animation for price updates
    }

    updateView(animate = true) {
        const portfolio = this.portfolioService.getPortfolio();
        this.portfolioView.render(portfolio, animate);
        
        // Update holdings view if available
        if (this.holdingsView) {
            const holdings = this.portfolioService.getHoldings();
            const priceMap = this.priceService.getAllPrices();
            this.holdingsView.render(holdings, priceMap);
        }
    }
}
