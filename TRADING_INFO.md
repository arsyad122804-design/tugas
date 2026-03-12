# Halaman Trading - Panduan Lengkap

## 📊 Tentang Halaman Trading

Halaman trading adalah halaman detail cryptocurrency dengan fitur buy/sell yang lengkap, mirip dengan aplikasi trading profesional.

## ✅ Fitur yang Sudah Ada

### 1. **Header dengan Info Coin**
- ✅ Tombol back untuk kembali
- ✅ Icon & nama cryptocurrency
- ✅ Tombol search, share, notifikasi, favorite

### 2. **Tabs Navigasi**
- Price Chart (active)
- Exchanges
- Portfolio
- Info

### 3. **Price Section**
- ✅ Harga real-time dalam USD
- ✅ Persentase perubahan (hijau/merah)
- ✅ Konversi ke Rupiah
- ✅ Update otomatis setiap 3 detik

### 4. **Converter**
- ✅ Input jumlah crypto
- ✅ Konversi otomatis ke USD
- ✅ Real-time calculation

### 5. **Chart Harga**
- ✅ Grafik harga dengan gradient
- ✅ Visualisasi pergerakan harga
- ✅ Smooth animation

### 6. **Time Range**
- 1H, 24H, 7D, 1M, 3M, 1Y, MAX
- Price chart toggle

### 7. **Performance Stats**
- ✅ 24H, 7D, 14D, 30D, 60D, 1Y
- ✅ Persentase perubahan
- ✅ Warna hijau (naik) / merah (turun)

### 8. **Trading Buttons**
- ✅ Tombol BUY (hijau)
- ✅ Tombol SELL (merah)
- ✅ Fixed di bottom

### 9. **Modal Trading** 🎯
- ✅ Toggle Lot / Rupiah
- ✅ Input jumlah
- ✅ Estimasi total
- ✅ Quick amount (25%, 50%, 75%, 100%)
- ✅ Saldo tersedia
- ✅ Tombol "BUY LETS GO! 🚀" atau "SELL LETS GO! 💰"

## 🎮 Cara Menggunakan

### Dari Market ke Trading:
1. Buka halaman **Market** (`market.html`)
2. Klik tombol **Buy** pada coin yang diinginkan
3. Otomatis masuk ke halaman **Trading** dengan data coin tersebut

### Di Halaman Trading:

#### **Untuk Buy:**
1. Klik tombol **BUY** (hijau) di bottom
2. Modal trading akan muncul
3. Pilih mode: **Lot** atau **Rupiah**
   - **Lot**: Input jumlah crypto (contoh: 0.5 BTC)
   - **Rupiah**: Input jumlah uang (contoh: 1000000 IDR)
4. Atau klik quick amount: 25%, 50%, 75%, 100%
5. Lihat estimasi total
6. Klik **"BUY LETS GO! 🚀"**
7. Transaksi berhasil!

#### **Untuk Sell:**
1. Klik tombol **SELL** (merah) di bottom
2. Modal trading akan muncul
3. Pilih mode: **Lot** atau **Rupiah**
4. Input jumlah atau klik quick amount
5. Lihat estimasi total
6. Klik **"SELL LETS GO! 💰"**
7. Transaksi berhasil!

## 🎨 Mode Trading

### Mode Lot:
- Input dalam satuan cryptocurrency
- Contoh: 0.5 BTC, 1.25 ETH
- Estimasi dalam USD
- Cocok untuk trader berpengalaman

### Mode Rupiah:
- Input dalam satuan Rupiah (IDR)
- Contoh: Rp 1.000.000
- Otomatis convert ke crypto
- Cocok untuk pemula

## 💡 Quick Amount

Tombol cepat untuk set jumlah berdasarkan saldo:
- **25%**: Gunakan 25% dari saldo
- **50%**: Gunakan 50% dari saldo
- **75%**: Gunakan 75% dari saldo
- **100%**: Gunakan semua saldo (all in)

## 📊 Fitur Chart

### Time Range:
- **1H**: 1 jam terakhir
- **24H**: 24 jam terakhir (default)
- **7D**: 7 hari terakhir
- **1M**: 1 bulan terakhir
- **3M**: 3 bulan terakhir
- **1Y**: 1 tahun terakhir
- **MAX**: Semua data historis

### Performance Stats:
Menampilkan performa coin dalam berbagai periode:
- Hijau (▲): Harga naik
- Merah (▼): Harga turun

## 🔧 Kustomisasi

### Mengubah Coin Default:
Edit `trading.js`:
```javascript
let currentCoin = {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2462.69,
    icon: 'Ξ',
    color: '#627eea'
};
```

### Mengubah Saldo Default:
```javascript
let availableBalance = 10000; // USD
```

### Mengubah Kurs IDR:
```javascript
const idrRate = 15000; // 1 USD = 15000 IDR
```

## 🎯 Alur Lengkap

```
Market Page
    ↓ (Klik Buy)
Trading Page
    ↓ (Klik BUY/SELL)
Modal Trading
    ↓ (Pilih Lot/Rupiah)
Input Amount
    ↓ (Set Quick Amount atau Manual)
Review Estimate
    ↓ (Klik BUY/SELL LETS GO)
Transaction Success!
```

## 🚀 Fitur yang Bisa Ditambahkan

### 1. **Order Types**
- Market Order
- Limit Order
- Stop Loss
- Take Profit

### 2. **Advanced Chart**
- Candlestick chart
- Volume bars
- Technical indicators (RSI, MACD, Bollinger Bands)
- Drawing tools

### 3. **Order History**
- Riwayat transaksi
- Open orders
- Completed orders
- Cancelled orders

### 4. **Portfolio**
- Total balance
- Asset allocation
- Profit/Loss
- Performance chart

### 5. **Real-time Data**
- WebSocket connection
- Live price updates
- Order book
- Recent trades

### 6. **Notifications**
- Price alerts
- Order filled
- Stop loss triggered
- Take profit reached

## 📱 Responsive Design

Halaman trading sudah responsive:
- **Desktop**: Full layout dengan semua fitur
- **Tablet**: Optimized layout
- **Mobile**: Touch-friendly, bottom buttons

## 🎨 Color Scheme

- **Background**: #0a0e1a (dark blue)
- **Cards**: #1a1f2e (lighter blue)
- **Buy**: #10b981 (green)
- **Sell**: #ef4444 (red)
- **Text**: white / #8b93a7 (gray)

## ⚡ Performance

- Chart rendering: Canvas API
- Price updates: 3 seconds interval
- Smooth animations: CSS transitions
- Optimized for mobile

## 🔗 Navigasi

- **Back Button**: Kembali ke Market
- **Logo**: (bisa ditambahkan) Ke Home
- **Tabs**: Switch between views

## 📞 Link Terkait

- Market: [market.html](market.html)
- Trading: [trading.html](trading.html?symbol=BTC)
- Academy: [academy.html](academy.html)
- Berita: [berita.html](berita.html)

## ✨ Highlight Features

1. **Professional UI** - Design seperti app trading real
2. **Dual Mode** - Lot & Rupiah untuk semua level
3. **Quick Amount** - Trading cepat dengan 1 klik
4. **Real-time Price** - Update otomatis
5. **Beautiful Chart** - Visualisasi yang menarik
6. **Smooth Modal** - Animasi yang halus
7. **Mobile Friendly** - Optimized untuk HP

---

**Happy Trading! 🚀💰**
