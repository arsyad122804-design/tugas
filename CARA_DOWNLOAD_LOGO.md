# Cara Download Logo Cryptocurrency - Panduan Lengkap

## Metode 1: Menggunakan CryptoIcons.org (PALING MUDAH)

### Langkah-langkah:

1. **Buka website**: https://cryptoicons.org/

2. **Pilih style yang diinginkan**:
   - Color (warna penuh)
   - Black (hitam)
   - White (putih)
   - Icon (hanya icon)

3. **Download**:
   - Klik tombol "Download All" untuk download semua logo sekaligus (ZIP file)
   - Atau klik icon individual untuk download satu per satu

4. **Extract file ZIP**:
   - Extract ke folder `assets/coins/` di project Anda
   - Rename file sesuai symbol (btc.png, eth.png, dll)

---

## Metode 2: Menggunakan CoinGecko API (GRATIS & OTOMATIS)

### Cara menggunakan:

Tidak perlu download manual! Gunakan URL langsung dari CoinGecko:

```javascript
// Edit file market.js, ganti bagian icon:
const logoUrl = `https://assets.coingecko.com/coins/images/${coinId}/small/${symbol}.png`;
```

### Daftar Coin ID CoinGecko:

| Coin | Symbol | Coin ID |
|------|--------|---------|
| Bitcoin | BTC | 1 |
| Ethereum | ETH | 279 |
| Tether | USDT | 325 |
| BNB | BNB | 1839 |
| USD Coin | USDC | 6319 |
| Cardano | ADA | 2010 |
| Solana | SOL | 4128 |
| XRP | XRP | 52 |
| Dogecoin | DOGE | 5 |
| Polkadot | DOT | 6636 |

**Contoh penggunaan:**
```javascript
// Bitcoin
https://assets.coingecko.com/coins/images/1/small/bitcoin.png

// Ethereum
https://assets.coingecko.com/coins/images/279/small/ethereum.png
```

---

## Metode 3: Menggunakan CoinMarketCap

### Langkah-langkah:

1. **Buka**: https://coinmarketcap.com/

2. **Cari coin** yang diinginkan (contoh: Bitcoin)

3. **Klik kanan pada logo coin** → "Save image as..."

4. **Simpan dengan nama**: `btc.png`, `eth.png`, dll

5. **Pindahkan ke folder**: `assets/coins/`

---

## Metode 4: Menggunakan CryptoCompare

### URL Pattern:
```
https://www.cryptocompare.com/media/[ID]/[symbol].png
```

### Contoh:
```
Bitcoin: https://www.cryptocompare.com/media/37746251/btc.png
Ethereum: https://www.cryptocompare.com/media/37746238/eth.png
```

---

## Metode 5: Download dari GitHub Repository

### Repository dengan logo crypto gratis:

1. **Cryptocurrency Icons**
   - URL: https://github.com/spothq/cryptocurrency-icons
   - Cara: Clone atau download ZIP
   - Format: SVG dan PNG tersedia
   - Ukuran: 32x32, 128x128

2. **Crypto Icons**
   - URL: https://github.com/ErikThiart/cryptocurrency-icons
   - Format: SVG
   - Kualitas: High quality

### Cara download dari GitHub:

```bash
# Clone repository
git clone https://github.com/spothq/cryptocurrency-icons.git

# Atau download ZIP
# Klik tombol "Code" → "Download ZIP"
```

---

## CARA TERMUDAH: Gunakan CDN Langsung!

Tidak perlu download sama sekali! Edit file `market.js`:

```javascript
// Ganti bagian render icon dengan:
<div class="coin-icon">
    <img src="https://cryptoicons.org/api/icon/${crypto.symbol.toLowerCase()}/32" 
         alt="${crypto.symbol}"
         onerror="this.style.display='none'; this.parentElement.innerHTML='${crypto.icon}'; this.parentElement.style.background='${crypto.color}'">
</div>
```

### Keuntungan menggunakan CDN:
✅ Tidak perlu download manual
✅ Selalu update otomatis
✅ Hemat storage
✅ Loading cepat (cached)
✅ Fallback ke icon text jika gagal

---

## Implementasi Lengkap dengan CDN

### 1. Edit `market.js`:

Cari bagian ini:
```javascript
<div class="coin-icon" style="background: ${crypto.color}">${crypto.icon}</div>
```

Ganti dengan:
```javascript
<div class="coin-icon" style="background: ${crypto.color}">
    <img src="https://cryptoicons.org/api/icon/${crypto.symbol.toLowerCase()}/32" 
         alt="${crypto.symbol}"
         style="width: 100%; height: 100%; object-fit: contain;"
         onerror="this.style.display='none'; this.parentElement.textContent='${crypto.icon}'">
</div>
```

### 2. Edit `market.css`:

Tambahkan:
```css
.coin-icon {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: bold;
    overflow: hidden;
}

.coin-icon img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: transparent;
}
```

---

## Alternatif CDN Lainnya

### 1. CoinGecko CDN:
```html
<img src="https://assets.coingecko.com/coins/images/1/small/bitcoin.png">
```

### 2. CryptoCompare CDN:
```html
<img src="https://www.cryptocompare.com/media/37746251/btc.png">
```

### 3. Messari CDN:
```html
<img src="https://messari.io/asset-images/[symbol]/32.png">
```

---

## Troubleshooting

### Logo tidak muncul?
1. Cek koneksi internet
2. Pastikan symbol coin benar (huruf kecil)
3. Gunakan fallback ke icon text
4. Coba CDN alternatif

### Logo pecah/blur?
1. Gunakan ukuran lebih besar (64px atau 128px)
2. Gunakan format SVG jika tersedia
3. Compress dengan tools seperti TinyPNG

### Loading lambat?
1. Gunakan lazy loading
2. Compress gambar
3. Gunakan CDN dengan cache
4. Preload logo yang sering digunakan

---

## Rekomendasi Terbaik

**Untuk pemula**: Gunakan CDN CryptoIcons.org (tidak perlu download)

**Untuk production**: Download dari GitHub dan host sendiri

**Untuk prototype**: Gunakan icon text (sudah ada di kode)

---

## Contoh Kode Lengkap

```javascript
// market.js - Update bagian render
const renderCoinIcon = (crypto) => {
    return `
        <div class="coin-icon" style="background: ${crypto.color}">
            <img 
                src="https://cryptoicons.org/api/icon/${crypto.symbol.toLowerCase()}/32" 
                alt="${crypto.symbol}"
                loading="lazy"
                onerror="this.onerror=null; this.style.display='none'; this.parentElement.textContent='${crypto.icon}'"
            >
        </div>
    `;
};
```

---

## Kesimpulan

**Cara Tercepat**: Gunakan CDN (tidak perlu download)
**Cara Terbaik**: Download dari CryptoIcons.org atau GitHub
**Cara Termudah**: Biarkan icon text seperti sekarang (sudah bagus!)

Pilih metode yang sesuai dengan kebutuhan Anda!
