/**
 * Crypto Trading App
 * Application Entry Point with Dependency Injection
 */
class CryptoTradingApp {
    constructor(cryptoData = []) {
        this.initializeServices(cryptoData);
        this.initializePriceSimulation();
    }

    initializeServices(cryptoData) {
        // Create price map from crypto data
        const priceMap = {};
        cryptoData.forEach(coin => {
            priceMap[coin.symbol] = coin.price;
        });

        // Dependency Injection
        const storage = StorageFactory.create('localStorage');
        const portfolio = new Portfolio(0);
        const holdings = new Holdings();
        const priceService = new PriceService(priceMap);
        const portfolioService = new PortfolioService(portfolio, holdings, storage);
        const portfolioView = new PortfolioView();
        const holdingsView = new HoldingsView();
        const tradingController = new TradingController(
            portfolioService,
            priceService,
            portfolioView,
            holdingsView
        );

        // Store references
        this.storage = storage;
        this.portfolio = portfolio;
        this.holdings = holdings;
        this.priceService = priceService;
        this.portfolioService = portfolioService;
        this.portfolioView = portfolioView;
        this.holdingsView = holdingsView;
        this.controller = tradingController;
    }

    initializePriceSimulation() {
        // Simulate price updates every 5 seconds
        setInterval(() => {
            this.priceService.simulatePriceUpdate();
        }, 5000);
    }

    // Public API
    buy(symbol, amount) {
        return this.controller.buy(symbol, amount);
    }

    sell(symbol, amount) {
        return this.controller.sell(symbol, amount);
    }

    deposit(amount, paymentMethod) {
        return this.controller.deposit(amount, paymentMethod);
    }

    withdraw(amount, paymentMethod) {
        return this.controller.withdraw(amount, paymentMethod);
    }

    getPortfolio() {
        return this.controller.getPortfolio();
    }

    getHoldings() {
        return this.controller.getHoldings();
    }

    getHolding(symbol) {
        return this.controller.getHolding(symbol);
    }

    getPrice(symbol) {
        return this.priceService.getPrice(symbol);
    }

    getAllPrices() {
        return this.priceService.getAllPrices();
    }
}

// Auto-initialize when DOM is ready
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        // Check if cryptoData exists (from market.js or trading.js)
        if (typeof cryptoData !== 'undefined') {
            window.cryptoApp = new CryptoTradingApp(cryptoData);
            window.app = window.cryptoApp; // Shorthand
            console.log('✅ SOLID Crypto Trading App initialized');
            console.log('Use window.app or window.cryptoApp to access the app');
        } else {
            console.warn('⚠️ cryptoData not found. App will initialize with empty data.');
            window.cryptoApp = new CryptoTradingApp([]);
            window.app = window.cryptoApp;
        }
    });
}
