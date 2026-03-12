# Landing Page Investasi Kripto

Landing page untuk aplikasi investasi cryptocurrency dengan fitur interaktif.

## Fitur

✅ **Animasi Counter** - Angka 500k+ bergerak dari 0 dan kemudian sliding ke kiri-kanan
✅ **Scrolling Otomatis** - Konten di dalam mockup HP bergerak naik-turun otomatis
✅ **Navigasi Interaktif** - Klik coin untuk masuk ke halaman pembelian
✅ **Halaman Pembelian** - Form pembelian dengan chart harga
✅ **Warna Biru-Putih** - Tema warna biru dan putih sesuai permintaan
✅ **Responsive Design** - Tampilan menyesuaikan berbagai ukuran layar

## Cara Menggunakan

1. Buka file `index.html` di browser
2. Tunggu animasi counter dari 0 ke 500k
3. Setelah counter selesai, angka akan bergerak ke kiri-kanan
4. Konten di dalam HP akan scroll otomatis naik-turun
5. Klik salah satu coin untuk masuk ke halaman pembelian
6. Klik tombol "Back" untuk kembali ke halaman utama

## Struktur File

- `index.html` - Struktur HTML halaman
- `style.css` - Styling dan layout
- `script.js` - Animasi dan interaktivitas

## Kustomisasi

### Mengubah Warna
Edit file `style.css` pada bagian:
- `.btn-daftar` - Tombol daftar
- `.balance-card` - Kartu saldo di HP
- `.btn-buy` - Tombol beli

### Menambah Coin
Edit file `index.html` pada bagian `.coin-list` dan tambahkan:
```html
<div class="coin-item" data-coin="nama-coin">
    <!-- konten coin -->
</div>
```

### Mengatur Kecepatan Animasi
Edit file `script.js`:
- `autoScroll()` - Ubah nilai `0.5` untuk kecepatan scroll
- `animateCounter()` - Ubah `duration` untuk kecepatan counter
- `startSlidingAnimation()` - Ubah nilai `2` untuk kecepatan sliding

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Catatan

- Gambar logo dan avatar menggunakan placeholder
- Untuk produksi, ganti dengan gambar asli
- Chart menggunakan canvas dengan data random
- Untuk data real-time, integrasikan dengan API cryptocurrency
