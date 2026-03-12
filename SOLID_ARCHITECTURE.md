# SOLID Architecture Documentation

## Penerapan Prinsip SOLID dalam Crypto Trading App

### 1. Single Responsibility Principle (SRP)
**"Setiap class hanya memiliki satu alasan untuk berubah"**

#### Implementasi:
- **Portfolio.js**: Hanya mengelola data portfolio (balance, cash, invested)
- **Holdings.js**: Hanya mengelola kepemilikan cryptocurrency
- **StorageService.js**: Hanya mengelola penyimpanan data
- **PriceService.js**: Hanya mengelola harga cryptocurrency
- **PortfolioService.js**: Hanya mengelola operasi portfolio (buy, sell, deposit, withdraw)
- **PortfolioView.js**: Hanya mengelola tampilan UI portfolio
- **TradingController.js**: Hanya mengkoordinasikan trading operations

**Keuntungan:**
- Mudah di-maintain
- Mudah di-test
- Perubahan pada satu fitur tidak mempengaruhi yang lain

---

### 2. Open/Closed Principle (OCP)
**"Open for extension, closed for modification"**

#### Implementasi:
```javascript
// IStorage interface - bisa di-extend tanpa modifikasi
class IStorage {
    save(key, value) { throw new Error('Not implemented'); }
    load(key) { throw new Error('Not implemented'); }
}

// Extend dengan LocalStorageService
class LocalStorageService extends IStorage {
    save(key, value) { /* implementation */ }
    load(key) { /* implementation */ }
}

// Bisa tambah SessionStorageService tanpa ubah code existing
class SessionStorageService extends IStorage {
    save(key, value) { sessionStorage.setItem(key, value); }
    load(key) { return sessionStorage.getItem(key); }
}
```

**Keuntungan:**
- Bisa tambah storage type baru (IndexedDB, API, dll) tanpa ubah code existing
- Extensible untuk fitur baru

---

### 3. Liskov Substitution Principle (LSP)
**"Subclass harus bisa menggantikan parent class tanpa error"**

#### Implementasi:
```javascript
// Semua storage service bisa digunakan secara interchangeable
const storage1 = new LocalStorageService();
const storage2 = new SessionStorageService();

// Keduanya bisa digunakan dengan cara yang sama
storage1.save('key', 'value');
storage2.save('key', 'value');
```

**Keuntungan:**
- Polymorphism yang aman
- Mudah swap implementation

---

### 4. Interface Segregation Principle (ISP)
**"Client tidak boleh dipaksa depend pada interface yang tidak digunakan"**

#### Implementasi:
```javascript
// IStorage hanya punya method yang benar-benar dibutuhkan
class IStorage {
    save(key, value) {}
    load(key) {}
    remove(key) {}
}

// Tidak ada method yang tidak terpakai
// Jika butuh caching, buat interface terpisah
class ICacheStorage extends IStorage {
    clear() {}
    getAll() {}
}
```

**Keuntungan:**
- Interface yang lean dan focused
- Tidak ada method yang tidak terpakai

---

### 5. Dependency Inversion Principle (DIP)
**"Depend on abstractions, not concretions"**

#### Implementasi:
```javascript
// PortfolioService depend pada abstraction (interface), bukan concrete class
class PortfolioService {
    constructor(portfolio, holdings, storageService) {
        // Menerima interface IStorage, bukan LocalStorageService
        this.storage = storageService; // Could be any IStorage implementation
    }
}

// Dependency Injection di App
class CryptoTradingApp {
    initializeServices() {
        // Inject dependencies
        const storage = StorageFactory.create('localStorage');
        const portfolioService = new PortfolioService(
            new Portfolio(),
            new Holdings(),
            storage // Inject abstraction
        );
    }
}
```

**Keuntungan:**
- Loose coupling
- Easy to test (bisa inject mock storage)
- Flexible untuk ganti implementation

---

## Design Patterns yang Digunakan

### 1. Observer Pattern
**PriceService** menggunakan Observer pattern untuk notify perubahan harga:
```javascript
class PriceService {
    subscribe(observer) { this.observers.push(observer); }
    notifyObservers(symbol, oldPrice, newPrice) {
        this.observers.forEach(obs => obs.onPriceUpdate(symbol, oldPrice, newPrice));
    }
}
```

### 2. Factory Pattern
**StorageFactory** untuk create storage instances:
```javascript
class StorageFactory {
    static create(type) {
        switch (type) {
            case 'localStorage': return new LocalStorageService();
            case 'sessionStorage': return new SessionStorageService();
        }
    }
}
```

### 3. Dependency Injection
**CryptoTradingApp** menggunakan DI untuk inject dependencies:
```javascript
const controller = new TradingController(
    portfolioService,  // Injected
    priceService,      // Injected
    portfolioView      // Injected
);
```

---

## Struktur Folder

```
js/
├── models/
│   ├── Portfolio.js      # Data model untuk portfolio
│   └── Holdings.js       # Data model untuk holdings
├── services/
│   ├── StorageService.js # Service untuk storage
│   ├── PriceService.js   # Service untuk harga
│   └── PortfolioService.js # Service untuk portfolio operations
├── ui/
│   └── PortfolioView.js  # View untuk portfolio UI
├── controllers/
│   └── TradingController.js # Controller untuk trading
└── app.js                # Application entry point

```

---

## Cara Menggunakan

### 1. Include semua file di HTML:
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

### 2. Gunakan API:
```javascript
// Buy coin
const result = app.buy('BTC', 0.1);

// Sell coin
const result = app.sell('BTC', 0.05);

// Deposit
const result = app.deposit(1000, 'BCA');

// Withdraw
const result = app.withdraw(500, 'Dana');

// Get portfolio
const portfolio = app.getPortfolio();
```

---

## Testing

Dengan SOLID architecture, testing menjadi mudah:

```javascript
// Mock storage untuk testing
class MockStorage extends IStorage {
    constructor() {
        super();
        this.data = {};
    }
    save(key, value) { this.data[key] = value; }
    load(key) { return this.data[key]; }
}

// Test dengan mock
const mockStorage = new MockStorage();
const portfolioService = new PortfolioService(
    new Portfolio(),
    new Holdings(),
    mockStorage // Inject mock
);

// Test deposit
portfolioService.deposit(1000, 'BCA');
assert(portfolioService.portfolio.availableCash === 1000);
```

---

## Keuntungan Arsitektur Ini

1. **Maintainable**: Setiap class punya tanggung jawab yang jelas
2. **Testable**: Mudah di-test dengan dependency injection
3. **Extensible**: Mudah tambah fitur baru tanpa ubah code existing
4. **Scalable**: Struktur yang jelas untuk project yang berkembang
5. **Reusable**: Component bisa digunakan ulang
6. **Readable**: Code lebih mudah dibaca dan dipahami

---

## Migration dari Code Lama

Untuk migrate dari code lama ke SOLID architecture:

1. Replace `portfolio` object dengan `Portfolio` class
2. Replace `userHoldings` object dengan `Holdings` class
3. Replace localStorage calls dengan `StorageService`
4. Replace price updates dengan `PriceService`
5. Wrap semua operations dalam `TradingController`
6. Initialize dengan `CryptoTradingApp`

Code lama tetap bisa berjalan, tapi gradually migrate ke architecture baru.
