/**
 * Unit Tests for SOLID Architecture
 * Run in browser console or create a test page
 */

function runTests() {
    console.log('🧪 Running SOLID Architecture Tests...\n');
    
    let passed = 0;
    let failed = 0;
    
    // Test 1: Portfolio Model
    console.log('📦 Testing Portfolio Model...');
    try {
        const portfolio = new Portfolio(1000);
        assert(portfolio.availableCash === 1000, 'Initial cash should be 1000');
        assert(portfolio.investedAmount === 0, 'Initial invested should be 0');
        assert(portfolio.totalBalance === 1000, 'Total balance should be 1000');
        
        portfolio.deposit(500);
        assert(portfolio.availableCash === 1500, 'Cash after deposit should be 1500');
        
        portfolio.buy(300);
        assert(portfolio.availableCash === 1200, 'Cash after buy should be 1200');
        assert(portfolio.investedAmount === 300, 'Invested after buy should be 300');
        
        portfolio.sell(100);
        assert(portfolio.availableCash === 1300, 'Cash after sell should be 1300');
        assert(portfolio.investedAmount === 200, 'Invested after sell should be 200');
        
        portfolio.withdraw(300);
        assert(portfolio.availableCash === 1000, 'Cash after withdraw should be 1000');
        
        console.log('✅ Portfolio Model tests passed\n');
        passed++;
    } catch (error) {
        console.error('❌ Portfolio Model tests failed:', error.message, '\n');
        failed++;
    }
    
    // Test 2: Holdings Model
    console.log('📦 Testing Holdings Model...');
    try {
        const holdings = new Holdings();
        
        holdings.addHolding('BTC', 0.1, 50000);
        const btc = holdings.getHolding('BTC');
        assert(btc.amount === 0.1, 'BTC amount should be 0.1');
        assert(btc.avgPrice === 50000, 'BTC avg price should be 50000');
        
        holdings.addHolding('BTC', 0.1, 60000);
        const btc2 = holdings.getHolding('BTC');
        assert(btc2.amount === 0.2, 'BTC amount should be 0.2');
        assert(btc2.avgPrice === 55000, 'BTC avg price should be 55000');
        
        holdings.removeHolding('BTC', 0.1);
        const btc3 = holdings.getHolding('BTC');
        assert(btc3.amount === 0.1, 'BTC amount after sell should be 0.1');
        
        console.log('✅ Holdings Model tests passed\n');
        passed++;
    } catch (error) {
        console.error('❌ Holdings Model tests failed:', error.message, '\n');
        failed++;
    }
    
    // Test 3: Storage Service
    console.log('📦 Testing Storage Service...');
    try {
        const storage = new LocalStorageService();
        
        storage.save('test', { value: 123 });
        const loaded = storage.load('test');
        assert(loaded.value === 123, 'Loaded value should be 123');
        
        storage.remove('test');
        const removed = storage.load('test');
        assert(removed === null, 'Removed value should be null');
        
        console.log('✅ Storage Service tests passed\n');
        passed++;
    } catch (error) {
        console.error('❌ Storage Service tests failed:', error.message, '\n');
        failed++;
    }
    
    // Test 4: Price Service
    console.log('📦 Testing Price Service...');
    try {
        const priceService = new PriceService({ BTC: 50000, ETH: 3000 });
        
        assert(priceService.getPrice('BTC') === 50000, 'BTC price should be 50000');
        assert(priceService.getPrice('ETH') === 3000, 'ETH price should be 3000');
        
        let notified = false;
        const observer = {
            onPriceUpdate: (symbol, oldPrice, newPrice) => {
                notified = true;
                assert(symbol === 'BTC', 'Symbol should be BTC');
                assert(oldPrice === 50000, 'Old price should be 50000');
                assert(newPrice === 60000, 'New price should be 60000');
            }
        };
        
        priceService.subscribe(observer);
        priceService.updatePrice('BTC', 60000);
        assert(notified, 'Observer should be notified');
        
        console.log('✅ Price Service tests passed\n');
        passed++;
    } catch (error) {
        console.error('❌ Price Service tests failed:', error.message, '\n');
        failed++;
    }
    
    // Test 5: Portfolio Service
    console.log('📦 Testing Portfolio Service...');
    try {
        const mockStorage = new MockStorage();
        const portfolio = new Portfolio(1000);
        const holdings = new Holdings();
        const portfolioService = new PortfolioService(portfolio, holdings, mockStorage);
        
        const depositResult = portfolioService.deposit(500, 'BCA');
        assert(depositResult.success === true, 'Deposit should succeed');
        assert(portfolio.availableCash === 1500, 'Cash should be 1500');
        
        const buyResult = portfolioService.buy('BTC', 0.1, 50000);
        assert(buyResult.success === true, 'Buy should succeed');
        assert(portfolio.availableCash === -3500, 'Cash should be -3500'); // 1500 - 5000
        
        console.log('✅ Portfolio Service tests passed\n');
        passed++;
    } catch (error) {
        console.error('❌ Portfolio Service tests failed:', error.message, '\n');
        failed++;
    }
    
    // Summary
    console.log('═══════════════════════════════════');
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`📊 Total: ${passed + failed}`);
    console.log('═══════════════════════════════════\n');
    
    if (failed === 0) {
        console.log('🎉 All tests passed!');
    } else {
        console.log('⚠️ Some tests failed. Please check the errors above.');
    }
}

// Helper function
function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

// Mock Storage for testing
class MockStorage extends IStorage {
    constructor() {
        super();
        this.data = {};
    }
    
    save(key, value) {
        this.data[key] = JSON.parse(JSON.stringify(value));
        return true;
    }
    
    load(key) {
        return this.data[key] || null;
    }
    
    remove(key) {
        delete this.data[key];
        return true;
    }
    
    clear() {
        this.data = {};
        return true;
    }
}

// Auto-run tests if in test environment
if (typeof window !== 'undefined' && window.location.search.includes('test=true')) {
    window.addEventListener('DOMContentLoaded', runTests);
}

// Export for manual testing
if (typeof window !== 'undefined') {
    window.runTests = runTests;
}

console.log('💡 Run tests manually: runTests()');
