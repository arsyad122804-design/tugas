# 📊 Holdings Feature - Documentation

## 🎯 Overview

Fitur Holdings menampilkan daftar semua cryptocurrency yang sudah dibeli oleh user. Setiap coin yang dibeli akan muncul dengan icon, symbol, jumlah, harga, dan profit/loss yang sesuai.

## ✨ Features

### 1. Automatic Display
- Setiap kali user buy coin, otomatis muncul di holdings list
- Real-time update saat harga berubah
- Profit/loss calculation otomatis

### 2. Coin Information
Setiap holding card menampilkan:
- **Icon** - Symbol coin yang unik (₿ untuk BTC, Ξ untuk ETH, dll)
- **Symbol** - Nama coin (BTC, ETH, SOL, dll)
- **Amount** - Jumlah coin yang dimiliki (8 decimal precision)
- **Current Value** - Nilai total saat ini dalam USD
- **Profit/Loss** - Keuntungan/kerugian dalam USD dan %
- **Average Price** - Harga rata-rata pembelian
- **Current Price** - Harga saat ini

### 3. Color Coding
- **Green (▲)** - Profit (harga naik)
- **Red (▼)** - Loss (harga turun)
- **Unique Colors** - Setiap coin punya warna icon yang berbeda

## 🎨 Supported Coins

| Coin | Symbol | Icon | Color |
|------|--------|------|-------|
| Bitcoin | BTC | ₿ | Orange (#f7931a) |
| Ethereum | ETH | Ξ | Blue (#627eea) |
| Binance Coin | BNB | B | Yellow (#f3ba2f) |
| Solana | SOL | ◎ | Purple (#9945ff) |
| Ripple | XRP | ✕ | Black (#000000) |
| Cardano | ADA | ₳ | Blue (#0033ad) |
| Dogecoin | DOGE | Ð | Gold (#c2a633) |
| Polkadot | DOT | ● | Pink (#e6007a) |
| Polygon | MATIC | M | Purple (#8247e5) |
| Litecoin | LTC | Ł | Blue (#345d9d) |
| Avalanche | AVAX | A | Red (#e84142) |
| Chainlink | LINK | L | Blue (#2a5ada) |
| Uniswap | UNI | 🦄 | Pink (#ff007a) |
| Cosmos | ATOM | A | Dark (#2e3148) |
| Stellar | XLM | * | Black (#000000) |

## 📁 File Structure

```
js/
└── ui/
    └── HoldingsView.js    # Holdings display component
```

## 🚀 Usage

### Automatic Integration

Holdings otomatis muncul setelah buy coin:

```javascript
// User buy BTC
app.buy('BTC', 0.1);

// Holdings otomatis update dan tampil:
// ₿ BTC
// 0.10000000 BTC
// $5,000.00
// ▲ $500.00 (11.11%)
```

### Manual Render

```javascript
// Get holdings view instance
const holdingsView = app.holdingsView;

// Get holdings data
const holdings = app.getHoldings();
const prices = app.getAllPrices();

// Render
holdingsView.render(holdings, prices);
```

## 🎯 Example Scenarios

### Scenario 1: Buy Bitcoin
```javascript
// 1. Deposit money
app.deposit(10000, 'BCA');

// 2. Buy BTC at $50,000
app.buy('BTC', 0.1);

// Holdings shows:
// ₿ BTC
// 0.10000000 BTC
// $5,000.00
// Avg: $50,000.00 | Now: $50,000.00
```

### Scenario 2: Price Goes Up (Profit)
```javascript
// Price increases to $55,000
// Holdings automatically updates:
// ₿ BTC
// 0.10000000 BTC
// $5,500.00
// ▲ $500.00 (10.00%)
// Avg: $50,000.00 | Now: $55,000.00
```

### Scenario 3: Price Goes Down (Loss)
```javascript
// Price decreases to $45,000
// Holdings automatically updates:
// ₿ BTC
// 0.10000000 BTC
// $4,500.00
// ▼ $500.00 (-10.00%)
// Avg: $50,000.00 | Now: $45,000.00
```

### Scenario 4: Multiple Coins
```javascript
// Buy multiple coins
app.buy('BTC', 0.1);   // Bitcoin
app.buy('ETH', 2);     // Ethereum
app.buy('SOL', 10);    // Solana

// Holdings shows all 3 coins:
// ₿ BTC - 0.10000000 BTC - $5,000.00
// Ξ ETH - 2.00000000 ETH - $6,000.00
// ◎ SOL - 10.00000000 SOL - $1,000.00
```

### Scenario 5: Average Price Calculation
```javascript
// Buy BTC at different prices
app.buy('BTC', 0.1);   // at $50,000 = $5,000
app.buy('BTC', 0.1);   // at $60,000 = $6,000

// Holdings shows:
// ₿ BTC
// 0.20000000 BTC
// Total: $11,000.00
// Avg Price: $55,000.00  // (5000 + 6000) / 0.2
```

## 🎨 UI Components

### Holdings Container
```html
<div id="holdingsContainer"></div>
```

### Holdings Card Structure
```html
<div class="holding-card">
    <div class="holding-left">
        <div class="holding-icon">₿</div>
        <div class="holding-info">
            <div class="holding-symbol">BTC</div>
            <div class="holding-amount">0.10000000 BTC</div>
        </div>
    </div>
    <div class="holding-right">
        <div class="holding-value">$5,000.00</div>
        <div class="holding-profit positive">▲ $500.00 (10.00%)</div>
        <div class="holding-price">
            Avg: $50,000.00 | Now: $55,000.00
        </div>
    </div>
</div>
```

### Empty State
```html
<div class="holdings-empty">
    <div class="empty-icon">📊</div>
    <h3>No Holdings Yet</h3>
    <p>Start investing by buying your first cryptocurrency!</p>
</div>
```

## 🔧 Customization

### Add New Coin Icon
```javascript
// In HoldingsView.js
getCoinIcon(symbol) {
    const icons = {
        'BTC': '₿',
        'ETH': 'Ξ',
        'NEWCOIN': '🚀',  // Add new coin
    };
    return icons[symbol] || symbol.charAt(0);
}
```

### Add New Coin Color
```javascript
// In HoldingsView.js
getCoinColor(symbol) {
    const colors = {
        'BTC': '#f7931a',
        'ETH': '#627eea',
        'NEWCOIN': '#ff6b6b',  // Add new color
    };
    return colors[symbol] || '#0ea5e9';
}
```

## 📊 Data Flow

```
User buys coin
    ↓
app.buy('BTC', 0.1)
    ↓
TradingController.buy()
    ↓
PortfolioService.buy()
    ↓
Holdings.addHolding()
    ↓
TradingController.updateView()
    ↓
HoldingsView.render()
    ↓
Holdings displayed with icon ✨
```

## 🎯 Integration Points

### market.html
```html
<!-- Holdings Section -->
<div class="holdings-section">
    <div id="holdingsContainer"></div>
</div>

<!-- Include HoldingsView -->
<script src="js/ui/HoldingsView.js"></script>
```

### trading.html
```html
<!-- Holdings Section -->
<div class="holdings-section" style="padding: 20px;">
    <div id="holdingsContainer"></div>
</div>

<!-- Include HoldingsView -->
<script src="js/ui/HoldingsView.js"></script>
```

## 💡 Tips

1. **Precision**: Holdings menampilkan 8 decimal places untuk accuracy
2. **Real-time**: Harga update otomatis setiap 5 detik
3. **Responsive**: UI responsive untuk mobile dan desktop
4. **Click**: Holdings card bisa diklik untuk future features (detail view)
5. **Empty State**: Tampilan khusus saat belum ada holdings

## 🐛 Troubleshooting

### Holdings tidak muncul?
```javascript
// Check if container exists
console.log(document.getElementById('holdingsContainer'));

// Check if holdings data exists
console.log(app.getHoldings());

// Manual render
app.holdingsView.render(app.getHoldings(), app.getAllPrices());
```

### Icon tidak sesuai?
```javascript
// Check coin symbol
console.log(app.getHolding('BTC'));

// Update icon mapping in HoldingsView.js
```

### Profit/loss tidak akurat?
```javascript
// Check prices
console.log(app.getPrice('BTC'));

// Check holding data
console.log(app.getHolding('BTC'));
// Should show: { amount: 0.1, avgPrice: 50000 }
```

## ✅ Features Checklist

- ✅ Automatic display after buy
- ✅ Unique icon per coin
- ✅ Unique color per coin
- ✅ Real-time price updates
- ✅ Profit/loss calculation
- ✅ Average price tracking
- ✅ Current price display
- ✅ Responsive design
- ✅ Empty state
- ✅ Hover effects
- ✅ 8 decimal precision

## 🎉 Status

✅ **FULLY IMPLEMENTED**

Holdings feature sudah terintegrasi dengan SOLID architecture dan siap digunakan!

---

**Happy Trading! 📊**

Setiap coin yang dibeli akan otomatis muncul dengan icon dan informasi lengkap!
