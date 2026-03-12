# Panduan Logo Cryptocurrency

## Cara Menambahkan Logo Coin

Untuk mengganti icon text dengan logo gambar asli, ikuti langkah berikut:

### 1. Download Logo Cryptocurrency

Download logo dari sumber berikut:
- **CoinGecko**: https://www.coingecko.com/
- **CoinMarketCap**: https://coinmarketcap.com/
- **Cryptocurrency Icons**: https://cryptoicons.org/
- **CryptoCompare**: https://www.cryptocompare.com/

### 2. Struktur Folder

Buat folder `assets/coins/` dan simpan logo dengan format:
```
assets/
  └── coins/
      ├── btc.png
      ├── eth.png
      ├── usdt.png
      ├── bnb.png
      ├── usdc.png
      ├── ada.png
      ├── sol.png
      ├── xrp.png
      ├── luna.png
      ├── doge.png
      ├── dot.png
      ├── avax.png
      ├── matic.png
      ├── shib.png
      ├── ltc.png
      ├── link.png
      ├── uni.png
      ├── atom.png
      ├── algo.png
      ├── vet.png
      ├── trx.png
      ├── xlm.png
      ├── xmr.png
      ├── eos.png
      ├── aave.png
      ├── fil.png
      ├── hbar.png
      ├── egld.png
      ├── theta.png
      ├── xtz.png
      ├── bch.png
      ├── mana.png
      ├── sand.png
      ├── axs.png
      ├── ftm.png
      ├── one.png
      ├── near.png
      ├── flow.png
      ├── ape.png
      └── qnt.png
```

### 3. Update JavaScript

Edit file `market.js`, ganti bagian icon dari text menjadi image:

**Sebelum:**
```javascript
<div class="coin-icon" style="background: ${crypto.color}">${crypto.icon}</div>
```

**Sesudah:**
```javascript
<div class="coin-icon">
    <img src="assets/coins/${crypto.symbol.toLowerCase()}.png" alt="${crypto.symbol}" 
         onerror="this.style.display='none'; this.parentElement.innerHTML='${crypto.icon}'; this.parentElement.style.background='${crypto.color}'">
</div>
```

### 4. Update CSS

Edit file `market.css`, tambahkan style untuk image:

```css
.coin-icon img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}
```

### 5. Ukuran Logo yang Disarankan

- Format: PNG dengan background transparan
- Ukuran: 32x32px atau 64x64px
- Kualitas: High resolution untuk tampilan retina

### 6. Alternatif: Menggunakan CDN

Jika tidak ingin download manual, gunakan CDN:

```javascript
// Contoh menggunakan CryptoCompare CDN
const logoUrl = `https://www.cryptocompare.com/media/37746251/btc.png`;

// Atau menggunakan CoinGecko API
const logoUrl = `https://assets.coingecko.com/coins/images/1/small/bitcoin.png`;
```

### 7. Daftar Symbol untuk Download

- BTC (Bitcoin)
- ETH (Ethereum)
- USDT (Tether)
- BNB (Binance Coin)
- USDC (USD Coin)
- ADA (Cardano)
- SOL (Solana)
- XRP (Ripple)
- LUNA (Terra)
- DOGE (Dogecoin)
- DOT (Polkadot)
- AVAX (Avalanche)
- MATIC (Polygon)
- SHIB (Shiba Inu)
- LTC (Litecoin)
- LINK (Chainlink)
- UNI (Uniswap)
- ATOM (Cosmos)
- ALGO (Algorand)
- VET (VeChain)
- TRX (Tron)
- XLM (Stellar)
- XMR (Monero)
- EOS (EOS)
- AAVE (Aave)
- FIL (Filecoin)
- HBAR (Hedera)
- EGLD (Elrond)
- THETA (Theta)
- XTZ (Tezos)
- BCH (Bitcoin Cash)
- MANA (Decentraland)
- SAND (The Sandbox)
- AXS (Axie Infinity)
- FTM (Fantom)
- ONE (Harmony)
- NEAR (Near Protocol)
- FLOW (Flow)
- APE (ApeCoin)
- QNT (Quant)

## Tips

1. Gunakan logo dengan background transparan
2. Pastikan semua logo memiliki ukuran yang sama
3. Compress logo untuk loading lebih cepat
4. Gunakan fallback ke icon text jika logo gagal load
5. Cache logo di browser untuk performa lebih baik
