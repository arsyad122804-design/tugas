# SOLID Architecture - Crypto Trading App

## 📁 Struktur Folder

```
js/
├── models/                    # Data Models
│   ├── Portfolio.js          # Portfolio model (balance, cash, invested)
│   └── Holdings.js           # Holdings model (coin ownership)
├── services/                  # Business Logic Services
│   ├── StorageService.js     # Storage abstraction (localStorage)
│   ├── PriceService.js       # Price management + Observer pattern
│   └── PortfolioService.js   # Portfolio operations (buy, sell, deposit, withdraw)
├── ui/                        # User Interface
│   └── PortfolioView.js      # Portfolio UI rendering with animations
├── controllers/               # Controllers
│   └── TradingController.js  # Trading operations coordinator
├── tests/                     # Unit Tests
│   └── test.js               # Test suite for all components
├── app.js                     # Application entry point
├── integration.js             # Integration layer for legacy code
└── README.md                  # This file
```

## 🎯 SOLID Principles

### 1. Single Responsibility Principle (SRP)
Setiap class hanya memiliki satu tanggung jawab:
- `Portfolio` → Mengelola balance
- `Holdings` → Mengelola kepemilikan coin
- `StorageService` → Mengelola penyimpanan
- `PriceService` → Mengelola harga
- `PortfolioService` → Mengelola operasi portfolio
- `PortfolioView` → Mengelola tampilan UI
- `TradingController` → Mengkoordinasikan trading

### 2. Open/Closed Principle (OCP)
Open for extension, closed for modification:
```javascript
// Bisa extend IStorage tanpa modifikasi
class APIStorage extends IStorage {
    async save(key, value) {
        await fetch('/api/save', { body: { key, value } });
    }
}
```

### 3. Liskov Substitution Principle (LSP)
Subclass bisa menggantikan parent class:
```javascript
const storage1 = new LocalStorageService();
const storage2 = new SessionStorageService();
// Keduanya bisa digunakan dengan cara yang sama
```

### 4. Interface Segregation Principle (ISP)
Interface yang lean dan focused:
```javascript
class IStorage {
    save(key, value) {}
    load(key) {}
    remove(key) {}
    clear() {}
}
// Tidak ada method yang tidak terpakai
```

### 5. Dependency Inversion Principle (DIP)
Depend on abstractions, not concretions:
```javascript
class PortfolioService {
    constructor(portfolio, holdings, storageService) {
        this.storage = storageService; // IStorage interface
    }
}
```

## 🚀 Cara Menggunakan

### 1. Include di HTML

Tambahkan di `<head>` atau sebelum `</body>`:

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

<!-- Integration (optional) -->
<script src="js/integration.js"></script>
```

### 2. Gunakan API

```javascript
// App auto-initialize saat DOM ready
// Akses via window.app atau window.cryptoApp

// Buy coin
const result = app.buy('BTC', 0.1);
console.log(result);
// { success: true, message: "Successfully bought...", portfolio: {...}, holding: {...} }

// Sell coin
const result = app.sell('BTC', 0.05);

// Deposit
const result = app.deposit(1000, 'BCA');

// Withdraw
const result = app.withdraw(500, 'Dana');

// Get portfolio
const portfolio = app.getPortfolio();
console.log(portfolio);
// { totalBalance: 1500, availableCash: 1000, investedAmount: 500 }

// Get holdings
const holdings = app.getHoldings();
console.log(holdings);
// { BTC: { amount: 0.1, avgPrice: 50000 }, ETH: { amount: 2, avgPrice: 3000 } }

// Get specific holding
const btcHolding = app.getHolding('BTC');
console.log(btcHolding);
// { amount: 0.1, avgPrice: 50000 }

// Get price
const btcPrice = app.getPrice('BTC');
console.log(btcPrice); // 50000

// Get all prices
const prices = app.getAllPrices();
console.log(prices);
// { BTC: 50000, ETH: 3000, ... }
```

## 🧪 Testing

### Run Tests

```javascript
// Di browser console
runTests();
```

### Test Coverage

- ✅ Portfolio Model
- ✅ Holdings Model
- ✅ Storage Service
- ✅ Price Service
- ✅ Portfolio Service
- ✅ Observer Pattern
- ✅ Dependency Injection

## 🎨 Design Patterns

### 1. Observer Pattern
`PriceService` menggunakan Observer pattern untuk notify perubahan harga:

```javascript
class PriceService {
    subscribe(observer) { ... }
    notifyObservers(symbol, oldPrice, newPrice) { ... }
}

// Usage
priceService.subscribe({
    onPriceUpdate: (symbol, oldPrice, newPrice) => {
        console.log(`${symbol} price changed from ${oldPrice} to ${newPrice}`);
    }
});
```

### 2. Factory Pattern
`StorageFactory` untuk create storage instances:

```javascript
const storage = StorageFactory.create('localStorage');
// atau
const storage = StorageFactory.create('sessionStorage');
```

### 3. Dependency Injection
`CryptoTradingApp` menggunakan DI:

```javascript
const controller = new TradingController(
    portfolioService,  // Injected
    priceService,      // Injected
    portfolioView      // Injected
);
```

## 📊 Data Flow

```
User Action (Buy/Sell/Deposit/Withdraw)
    ↓
App Instance (window.cryptoApp)
    ↓
TradingController
    ↓
PortfolioService → Portfolio/Holdings Models
    ↓
StorageService (localStorage)
    ↓
PortfolioView (Animated UI Update)
```

## 🔄 Price Update Flow

```
PriceService.simulatePriceUpdate()
    ↓
Notify Observers (Observer Pattern)
    ↓
TradingController.onPriceUpdate()
    ↓
Update Invested Amount
    ↓
PortfolioView.render(animate: false)
```

## 💡 Tips

1. **Debugging**: Check `window.cryptoApp` di console
2. **Testing**: Run `runTests()` untuk test semua component
3. **Storage**: Data tersimpan di localStorage dengan key `portfolio` dan `holdings`
4. **Price Updates**: Harga update otomatis setiap 5 detik
5. **Animations**: Portfolio update dengan animasi smooth (800ms)

## 🐛 Troubleshooting

### App tidak initialize?
```javascript
// Check cryptoData
console.log(typeof cryptoData);

// Check app
console.log(window.cryptoApp);

// Manual initialize
app = new CryptoTradingApp(cryptoData);
```

### Portfolio tidak update?
```javascript
// Check elements
console.log(document.getElementById('portfolioTotal'));
console.log(document.getElementById('portfolioCash'));
console.log(document.getElementById('portfolioInvested'));
```

### Storage tidak working?
```javascript
// Check localStorage
console.log(localStorage.getItem('portfolio'));
console.log(localStorage.getItem('holdings'));

// Clear storage
app.portfolioService.clearStorage();
```

## 📚 Resources

- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Design Patterns](https://refactoring.guru/design-patterns)
- [Clean Code](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882)

## ✅ Keuntungan

1. **Maintainable** - Code mudah di-maintain
2. **Testable** - Mudah di-test dengan dependency injection
3. **Extensible** - Mudah tambah fitur baru
4. **Scalable** - Struktur jelas untuk project yang berkembang
5. **Reusable** - Component bisa digunakan ulang
6. **Readable** - Code mudah dibaca dan dipahami

## 🎉 Status

✅ SOLID Architecture fully implemented and tested!
