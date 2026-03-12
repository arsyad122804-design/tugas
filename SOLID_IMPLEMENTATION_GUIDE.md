# SOLID Implementation Guide

## 🎯 Cara Implementasi SOLID Architecture

### Step 1: Include Files di HTML

Tambahkan di `<head>` atau sebelum `</body>` di file HTML Anda:

```html
<!-- SOLID Architecture Files -->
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

<!-- App Entry Point -->
<script src="js/app.js"></script>
```

---

### Step 2: Update HTML Elements

Pastikan HTML punya element IDs yang sesuai:

```html
<div class="portfolio-card">
    <div class="portfolio-item">
        <span class="portfolio-label">Total Saldo</span>
        <span class="portfolio-value" id="portfolioTotal">$0.00</span>
    </div>
    <div class="portfolio-item">
        <span class="portfolio-label">💵 Belum Diinvestasikan</span>
        <span class="portfolio-value cash" id="portfolioCash">$0.00</span>
    </div>
    <div class="portfolio-item">
        <span class="portfolio-label">📊 Sudah Diinvestasikan</span>
        <span class="portfolio-value invested" id="portfolioInvested">$0.00</span>
    </div>
</div>
```

---

### Step 3: Update Button Handlers

Ganti function calls dengan SOLID API:

#### Buy Button:
```javascript
// OLD WAY
function executeTrade() {
    // ... old code
}

// NEW WAY (SOLID)
function executeTrade() {
    const symbol = currentCoin.symbol;
    const amount = parseFloat(document.getElementById('tradeAmount').value);
    
    if (tradeType === 'buy') {
        const result = app.buy(symbol, amount);
        if (result.success) {
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    } else {
        const result = app.sell(symbol, amount);
        if (result.success) {
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    }
    
    closeTradeModal();
}
```

#### Deposit Button:
```javascript
// NEW WAY (SOLID)
function confirmDeposit() {
    if (!selectedPayment) {
        alert('❌ Pilih metode pembayaran terlebih dahulu!');
        return;
    }
    
    const amount = parseFloat(document.getElementById('depositAmount').value);
    
    if (!amount || amount <= 0) {
        alert('❌ Masukkan jumlah deposit yang valid!');
        return;
    }
    
    if (amount < 10) {
        alert('❌ Minimal deposit adalah $10.00');
        return;
    }
    
    const result = app.deposit(amount, selectedPayment);
    
    if (result.success) {
        alert(`✅ ${result.message}`);
        closeDepositModal();
    } else {
        alert(`❌ ${result.message}`);
    }
}
```

#### Withdraw Button:
```javascript
// NEW WAY (SOLID)
function confirmWithdraw() {
    if (!selectedPayment) {
        alert('❌ Pilih metode penarikan terlebih dahulu!');
        return;
    }
    
    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    
    if (!amount || amount <= 0) {
        alert('❌ Masukkan jumlah penarikan yang valid!');
        return;
    }
    
    const result = app.withdraw(amount, selectedPayment);
    
    if (result.success) {
        alert(`✅ ${result.message}`);
        closeDepositModal();
    } else {
        alert(`❌ ${result.message}`);
    }
}
```

---

### Step 4: Initialize App

Di file JavaScript utama (atau di app.js), pastikan cryptoData tersedia:

```javascript
// Existing cryptoData from market.js or trading.js
const cryptoData = [
    { symbol: 'BTC', name: 'Bitcoin', price: 35409.30, ... },
    { symbol: 'ETH', name: 'Ethereum', price: 2462.69, ... },
    // ... more coins
];

// App akan auto-initialize saat DOM ready
// Akses via window.cryptoApp
```

---

### Step 5: Testing

Test di browser console:

```javascript
// Check if app is initialized
console.log(window.cryptoApp);

// Test buy
const buyResult = app.buy('BTC', 0.1);
console.log(buyResult);

// Test sell
const sellResult = app.sell('BTC', 0.05);
console.log(sellResult);

// Test deposit
const depositResult = app.deposit(1000, 'BCA');
console.log(depositResult);

// Test withdraw
const withdrawResult = app.withdraw(500, 'Dana');
console.log(withdrawResult);

// Get portfolio
const portfolio = app.getPortfolio();
console.log(portfolio);
```

---

## 🔄 Migration Strategy

### Option 1: Gradual Migration (Recommended)
1. Include SOLID files alongside existing code
2. Slowly replace old functions with SOLID API
3. Test each replacement
4. Remove old code when fully migrated

### Option 2: Complete Replacement
1. Backup existing code
2. Include all SOLID files
3. Update all function calls at once
4. Test thoroughly
5. Remove old code

---

## 📊 Comparison: Old vs SOLID

### Old Way:
```javascript
// Scattered logic
let portfolio = { totalBalance: 0, availableCash: 0 };
let userHoldings = {};

function buyCoin(symbol, amount) {
    // Logic mixed with UI updates
    portfolio.availableCash -= amount * price;
    userHoldings[symbol] += amount;
    localStorage.setItem('portfolio', JSON.stringify(portfolio));
    updateUI();
}
```

### SOLID Way:
```javascript
// Clean separation of concerns
const result = app.buy(symbol, amount);
// All logic handled internally:
// - Validation
// - Portfolio update
// - Holdings update
// - Storage
// - UI update
// - Error handling
```

---

## 🎨 Benefits

### 1. Easier to Understand
```javascript
// Clear what each class does
Portfolio → Manages balance
Holdings → Manages coin ownership
PriceService → Manages prices
```

### 2. Easier to Test
```javascript
// Can test each component independently
const portfolio = new Portfolio();
portfolio.deposit(1000);
assert(portfolio.availableCash === 1000);
```

### 3. Easier to Extend
```javascript
// Add new storage without changing existing code
class APIStorage extends IStorage {
    async save(key, value) {
        await fetch('/api/save', { body: { key, value } });
    }
}
```

### 4. Easier to Maintain
```javascript
// Bug in storage? Only fix StorageService
// Bug in price? Only fix PriceService
// No need to touch other files
```

---

## 🚀 Next Steps

1. ✅ Include SOLID files in HTML
2. ✅ Update button handlers
3. ✅ Test in browser
4. ✅ Gradually migrate old code
5. ✅ Remove old code when done

---

## 💡 Tips

- Start with one feature (e.g., deposit)
- Test thoroughly before moving to next
- Keep old code commented until sure
- Use browser console for debugging
- Check `window.cryptoApp` for app instance

---

## 🐛 Troubleshooting

### App not initialized?
```javascript
// Check if cryptoData is defined
console.log(typeof cryptoData);

// Check if app is created
console.log(window.cryptoApp);

// Manually initialize if needed
app = new CryptoTradingApp(cryptoData);
```

### Portfolio not updating?
```javascript
// Check if elements exist
console.log(document.getElementById('portfolioTotal'));
console.log(document.getElementById('portfolioCash'));
console.log(document.getElementById('portfolioInvested'));
```

### Storage not working?
```javascript
// Check localStorage
console.log(localStorage.getItem('portfolio'));
console.log(localStorage.getItem('holdings'));
```

---

## 📚 Further Reading

- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Design Patterns](https://refactoring.guru/design-patterns)
- [Clean Code](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882)
