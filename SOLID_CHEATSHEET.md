# 📝 SOLID Architecture - Cheatsheet

## 🚀 Quick Commands

### Test Architecture
```bash
# Open test page
test-solid.html
```

### API Usage
```javascript
// Deposit money
app.deposit(1000, 'BCA');
// Returns: { success: true, message: "...", portfolio: {...} }

// Buy crypto
app.buy('BTC', 0.1);
// Returns: { success: true, message: "...", portfolio: {...}, holding: {...} }

// Sell crypto
app.sell('BTC', 0.05);
// Returns: { success: true, message: "...", portfolio: {...}, holding: {...} }

// Withdraw money
app.withdraw(500, 'Dana');
// Returns: { success: true, message: "...", portfolio: {...} }

// Get portfolio
app.getPortfolio();
// Returns: { totalBalance: 1500, availableCash: 1000, investedAmount: 500 }

// Get all holdings
app.getHoldings();
// Returns: { BTC: { amount: 0.1, avgPrice: 50000 }, ETH: {...} }

// Get specific holding
app.getHolding('BTC');
// Returns: { amount: 0.1, avgPrice: 50000 }

// Get price
app.getPrice('BTC');
// Returns: 50000

// Get all prices
app.getAllPrices();
// Returns: { BTC: 50000, ETH: 3000, ... }
```

### Run Tests
```javascript
runTests();
```

## 📁 File Structure

```
js/
├── models/
│   ├── Portfolio.js          # Balance management
│   └── Holdings.js           # Coin ownership
├── services/
│   ├── StorageService.js     # Storage (localStorage)
│   ├── PriceService.js       # Price + Observer
│   └── PortfolioService.js   # Portfolio operations
├── ui/
│   └── PortfolioView.js      # UI rendering
├── controllers/
│   └── TradingController.js  # Trading coordinator
├── tests/
│   └── test.js               # Unit tests
├── app.js                     # Entry point
└── integration.js             # Legacy bridge
```

## 🎯 SOLID Principles (Quick)

| Principle | Meaning | Example |
|-----------|---------|---------|
| **S**RP | One responsibility per class | `Portfolio` only manages balance |
| **O**CP | Open for extension | Extend `IStorage` for new storage |
| **L**SP | Subclass can replace parent | All storage services interchangeable |
| **I**SP | Lean interfaces | `IStorage` only has needed methods |
| **D**IP | Depend on abstractions | Inject `IStorage`, not `LocalStorageService` |

## 🔧 HTML Integration

### Include Scripts
```html
<!-- Models -->
<script src="js/models/Portfolio.js"></script>
<script src="js/models/Holdings.js"></script>

<!-- Services -->
<script src="js/services/StorageService.js"></script>
<script src="js/services/PriceService.js"></script>
<script src="js/services/PortfolioService.js"></script>

<!-- UI -->
<script src="js/ui/PortfolioView.js"></script>

<!-- Controllers -->
<script src="js/controllers/TradingController.js"></script>

<!-- App -->
<script src="js/app.js"></script>
```

### Required HTML Elements
```html
<span id="portfolioTotal">$0.00</span>
<span id="portfolioCash">$0.00</span>
<span id="portfolioInvested">$0.00</span>
```

### Button Handlers
```javascript
// Buy button
function executeTrade() {
    const result = app.buy(symbol, amount);
    if (result.success) alert(result.message);
}

// Deposit button
function confirmDeposit() {
    const result = app.deposit(amount, paymentMethod);
    if (result.success) alert(result.message);
}

// Withdraw button
function confirmWithdraw() {
    const result = app.withdraw(amount, paymentMethod);
    if (result.success) alert(result.message);
}
```

## 🎨 Design Patterns

### Observer Pattern
```javascript
// Subscribe to price updates
priceService.subscribe({
    onPriceUpdate: (symbol, oldPrice, newPrice) => {
        console.log(`${symbol}: ${oldPrice} → ${newPrice}`);
    }
});
```

### Factory Pattern
```javascript
// Create storage instance
const storage = StorageFactory.create('localStorage');
```

### Dependency Injection
```javascript
// Inject dependencies
const service = new PortfolioService(
    portfolio,      // Injected
    holdings,       // Injected
    storage         // Injected
);
```

## 🐛 Troubleshooting

### App not initialized?
```javascript
console.log(window.cryptoApp);  // Check if exists
```

### Portfolio not updating?
```javascript
console.log(document.getElementById('portfolioTotal'));  // Check element
```

### Clear storage
```javascript
localStorage.clear();  // Clear all
// or
localStorage.removeItem('portfolio');
localStorage.removeItem('holdings');
```

### Manual initialize
```javascript
const cryptoData = [
    { symbol: 'BTC', name: 'Bitcoin', price: 50000 }
];
window.cryptoApp = new CryptoTradingApp(cryptoData);
window.app = window.cryptoApp;
```

## 📊 Response Format

### Success Response
```javascript
{
    success: true,
    message: "Successfully bought 0.1 BTC at $50000.00",
    portfolio: {
        totalBalance: 1500,
        availableCash: 1000,
        investedAmount: 500
    },
    holding: {
        amount: 0.1,
        avgPrice: 50000
    }
}
```

### Error Response
```javascript
{
    success: false,
    message: "Insufficient cash balance"
}
```

## 🧪 Testing

### Run All Tests
```javascript
runTests();
```

### Test Individual Components
```javascript
// Test Portfolio
const portfolio = new Portfolio(1000);
portfolio.deposit(500);
console.log(portfolio.availableCash);  // 1500

// Test Holdings
const holdings = new Holdings();
holdings.addHolding('BTC', 0.1, 50000);
console.log(holdings.getHolding('BTC'));  // { amount: 0.1, avgPrice: 50000 }

// Test Storage
const storage = new LocalStorageService();
storage.save('test', { value: 123 });
console.log(storage.load('test'));  // { value: 123 }
```

## 💾 Storage Keys

```javascript
localStorage.getItem('portfolio');   // Portfolio data
localStorage.getItem('holdings');    // Holdings data
```

## 🎯 Common Use Cases

### Initialize with data
```javascript
const cryptoData = [
    { symbol: 'BTC', name: 'Bitcoin', price: 50000 },
    { symbol: 'ETH', name: 'Ethereum', price: 3000 }
];
const app = new CryptoTradingApp(cryptoData);
```

### Buy workflow
```javascript
// 1. Deposit first
app.deposit(10000, 'BCA');

// 2. Buy crypto
const result = app.buy('BTC', 0.1);

// 3. Check portfolio
console.log(app.getPortfolio());

// 4. Check holding
console.log(app.getHolding('BTC'));
```

### Sell workflow
```javascript
// 1. Check holding
const holding = app.getHolding('BTC');
console.log(holding.amount);  // 0.1

// 2. Sell
const result = app.sell('BTC', 0.05);

// 3. Check updated holding
console.log(app.getHolding('BTC'));  // { amount: 0.05, ... }
```

## 📚 Documentation Links

- **Overview**: [SOLID_SUMMARY.md](SOLID_SUMMARY.md)
- **Quick Start**: [SOLID_QUICK_START.md](SOLID_QUICK_START.md)
- **Architecture**: [SOLID_ARCHITECTURE.md](SOLID_ARCHITECTURE.md)
- **Implementation**: [SOLID_IMPLEMENTATION_GUIDE.md](SOLID_IMPLEMENTATION_GUIDE.md)
- **Technical**: [js/README.md](js/README.md)
- **Index**: [SOLID_INDEX.md](SOLID_INDEX.md)

## ⚡ Quick Tips

1. Always deposit before buying
2. Check holdings before selling
3. Use `app.getPortfolio()` to verify balance
4. Run `runTests()` to verify functionality
5. Check console for debug messages
6. Use browser DevTools to inspect localStorage

## 🎉 Features

✅ Animated portfolio updates (800ms)
✅ Real-time price updates (every 5s)
✅ Observer pattern for price changes
✅ LocalStorage persistence
✅ Error handling & validation
✅ Unit tests included
✅ Clean SOLID architecture

---

**Quick Reference Complete! 🚀**

For detailed docs, see [SOLID_INDEX.md](SOLID_INDEX.md)
