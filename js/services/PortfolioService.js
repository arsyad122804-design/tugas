/**
 * Portfolio Service
 * Single Responsibility: Mengelola operasi portfolio (buy, sell, deposit, withdraw)
 * Dependency Inversion: Depends on abstractions (IStorage)
 */
class PortfolioService {
    constructor(portfolio, holdings, storageService) {
        this.portfolio = portfolio;
        this.holdings = holdings;
        this.storage = storageService;
        
        // Load from storage
        this.loadFromStorage();
    }

    buy(symbol, amount, price) {
        const totalCost = amount * price;
        
        try {
            this.portfolio.buy(totalCost);
            this.holdings.addHolding(symbol, amount, price);
            this.saveToStorage();
            
            return {
                success: true,
                message: `Successfully bought ${amount} ${symbol} at $${price.toFixed(2)}`,
                portfolio: this.portfolio.toJSON(),
                holding: this.holdings.getHolding(symbol)
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    sell(symbol, amount, price) {
        const totalValue = amount * price;
        
        try {
            this.holdings.removeHolding(symbol, amount);
            this.portfolio.sell(totalValue);
            this.saveToStorage();
            
            return {
                success: true,
                message: `Successfully sold ${amount} ${symbol} at $${price.toFixed(2)}`,
                portfolio: this.portfolio.toJSON(),
                holding: this.holdings.getHolding(symbol)
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    deposit(amount, paymentMethod) {
        try {
            this.portfolio.deposit(amount);
            this.saveToStorage();
            
            return {
                success: true,
                message: `Successfully deposited $${amount.toFixed(2)} via ${paymentMethod}`,
                portfolio: this.portfolio.toJSON()
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    withdraw(amount, paymentMethod) {
        try {
            this.portfolio.withdraw(amount);
            this.saveToStorage();
            
            return {
                success: true,
                message: `Successfully withdrew $${amount.toFixed(2)} to ${paymentMethod}`,
                portfolio: this.portfolio.toJSON()
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }

    updateInvestedAmount(priceMap) {
        const totalValue = this.holdings.getTotalValue(priceMap);
        this.portfolio.updateInvestedAmount(totalValue);
        this.saveToStorage();
    }

    getPortfolio() {
        return this.portfolio.toJSON();
    }

    getHoldings() {
        return this.holdings.getAllHoldings();
    }

    getHolding(symbol) {
        return this.holdings.getHolding(symbol);
    }

    saveToStorage() {
        this.storage.save('portfolio', this.portfolio.toJSON());
        this.storage.save('holdings', this.holdings.toJSON());
    }

    loadFromStorage() {
        const portfolioData = this.storage.load('portfolio');
        const holdingsData = this.storage.load('holdings');

        if (portfolioData) {
            this.portfolio = Portfolio.fromJSON(portfolioData);
        }

        if (holdingsData) {
            this.holdings = Holdings.fromJSON(holdingsData);
        }
    }

    clearStorage() {
        this.storage.remove('portfolio');
        this.storage.remove('holdings');
    }
}
