# Panduan Navigasi Website Crypto Trading

## 🗺️ Struktur Website

Website ini terdiri dari beberapa halaman utama yang saling terhubung:

```
index.html (Landing Page)
    ├── market.html (Daftar Cryptocurrency)
    ├── academy.html (Pembelajaran & Tutorial)
    ├── berita.html (Berita Crypto)
    ├── auth.html (Login/Sign In)
    └── signup.html (Daftar/Sign Up)
```

---

## 📄 Halaman-Halaman

### 1. **Landing Page** (`index.html`)
**URL**: `/` atau `index.html`

**Konten:**
- Hero section dengan mockup HP
- Animasi counter 500k+ view downloader
- Avatar users
- Deskripsi cryptocurrency
- Scrolling otomatis di mockup HP

**Navigasi:**
- Logo → Kembali ke home
- MARKET → market.html
- ACADEMY → academy.html
- BERITA → berita.html
- MASUK → auth.html
- DAFTAR → signup.html

---

### 2. **Market** (`market.html`)
**URL**: `market.html`

**Konten:**
- 40 cryptocurrency dengan logo
- Harga real-time (update setiap 3 detik)
- Persentase 24h & 7d
- Search/pencarian coin
- Animasi naik/turun harga
- Market cap
- Tombol Buy

**Navigasi:**
- Logo → index.html
- MARKET → market.html (active)
- ACADEMY → academy.html
- BERITA → berita.html
- MASUK → auth.html
- DAFTAR → signup.html

**Fitur:**
- Ketik di search bar untuk cari coin
- Klik coin untuk detail (coming soon)
- Klik bintang untuk favorite

---

### 3. **Academy** (`academy.html`)
**URL**: `academy.html`

**Konten:**
- 15 kursus pembelajaran crypto
- Filter by level (Pemula/Menengah/Lanjutan)
- Learning path 5 langkah
- Durasi & jumlah lessons
- Foto kursus berkualitas HD

**Navigasi:**
- Logo → index.html
- MARKET → market.html
- ACADEMY → academy.html (active)
- BERITA → berita.html
- MASUK → auth.html
- DAFTAR → signup.html

**Fitur:**
- Klik tab untuk filter level
- Klik card kursus untuk detail (coming soon)
- Scroll untuk lihat learning path

---

### 4. **Berita** (`berita.html`)
**URL**: `berita.html`

**Konten:**
- 1 featured news besar
- 11 berita reguler
- Foto berita HD
- Kategori berita
- Tanggal & waktu baca

**Navigasi:**
- Logo → index.html
- MARKET → market.html
- ACADEMY → academy.html
- BERITA → berita.html (active)
- MASUK → auth.html
- DAFTAR → signup.html

**Fitur:**
- Klik berita untuk detail (coming soon)
- Featured news di atas
- Grid berita di bawah

---

### 5. **Login/Sign In** (`auth.html`)
**URL**: `auth.html`

**Konten:**
- Form login (email & password)
- Forgot password link
- Ilustrasi trading
- Link ke sign up

**Navigasi:**
- Tombol "sign up" → signup.html
- Link "Sign up" → signup.html
- Tidak ada navbar (full screen form)

**Fitur:**
- Toggle show/hide password
- Form validation
- Ilustrasi SVG animasi

---

### 6. **Sign Up/Daftar** (`signup.html`)
**URL**: `signup.html`

**Konten:**
- Form registrasi (email, password, confirm password)
- Ilustrasi trading
- Link ke sign in

**Navigasi:**
- Tombol "sign in" → auth.html
- Link "Sign in" → auth.html
- Tidak ada navbar (full screen form)

**Fitur:**
- Toggle show/hide password
- Password confirmation
- Form validation
- Ilustrasi SVG animasi

---

## 🔗 Alur Navigasi Lengkap

### Dari Landing Page:
```
index.html
    → Klik MARKET → market.html
    → Klik ACADEMY → academy.html
    → Klik BERITA → berita.html
    → Klik MASUK → auth.html
    → Klik DAFTAR → signup.html
```

### Dari Market:
```
market.html
    → Klik Logo → index.html
    → Klik ACADEMY → academy.html
    → Klik BERITA → berita.html
    → Klik MASUK → auth.html
    → Klik DAFTAR → signup.html
```

### Dari Academy:
```
academy.html
    → Klik Logo → index.html
    → Klik MARKET → market.html
    → Klik BERITA → berita.html
    → Klik MASUK → auth.html
    → Klik DAFTAR → signup.html
```

### Dari Berita:
```
berita.html
    → Klik Logo → index.html
    → Klik MARKET → market.html
    → Klik ACADEMY → academy.html
    → Klik MASUK → auth.html
    → Klik DAFTAR → signup.html
```

### Dari Auth/Login:
```
auth.html
    → Klik "sign up" → signup.html
    → Klik "Sign up" link → signup.html
```

### Dari Signup:
```
signup.html
    → Klik "sign in" → auth.html
    → Klik "Sign in" link → auth.html
```

---

## 🎯 Navbar Active State

Setiap halaman menampilkan menu yang sedang aktif dengan warna biru:

- **index.html**: Tidak ada active (landing page)
- **market.html**: MARKET berwarna biru
- **academy.html**: ACADEMY berwarna biru
- **berita.html**: BERITA berwarna biru
- **auth.html**: Tidak ada navbar
- **signup.html**: Tidak ada navbar

---

## 📱 Responsive Navigation

### Desktop (> 968px):
- Navbar lengkap dengan semua menu
- Logo di kiri
- Menu di tengah
- Tombol MASUK/DAFTAR di kanan

### Mobile (< 968px):
- Logo tetap tampil
- Menu disembunyikan (bisa ditambahkan hamburger menu)
- Tombol MASUK/DAFTAR tetap tampil

---

## 🔧 Cara Menambah Menu Baru

Edit semua file HTML dan tambahkan di navbar:

```html
<ul class="nav-menu">
    <li><a href="market.html">MARKET</a></li>
    <li><a href="academy.html">ACADEMY</a></li>
    <li><a href="berita.html">BERITA</a></li>
    <li><a href="menu-baru.html">MENU BARU</a></li> <!-- Tambah di sini -->
</ul>
```

Jangan lupa tambahkan class `active` di halaman yang sesuai:
```html
<li><a href="menu-baru.html" class="active">MENU BARU</a></li>
```

---

## ✅ Checklist Navigasi

- ✅ Logo mengarah ke index.html di semua halaman
- ✅ MARKET mengarah ke market.html
- ✅ ACADEMY mengarah ke academy.html
- ✅ BERITA mengarah ke berita.html
- ✅ MASUK mengarah ke auth.html
- ✅ DAFTAR mengarah ke signup.html
- ✅ Active state berfungsi dengan benar
- ✅ Responsive di mobile & desktop

---

## 🎨 Styling Navbar

Navbar menggunakan style yang konsisten di semua halaman:

- Background: `#1a1a1a`
- Text color: `#999` (default), `#0ea5e9` (active/hover)
- Sticky position di top
- Shadow untuk depth
- Smooth transitions

---

## 🚀 Testing Navigasi

### Cara Test:

1. **Buka index.html**
2. **Klik MARKET** → Harus masuk ke market.html
3. **Klik ACADEMY** → Harus masuk ke academy.html
4. **Klik BERITA** → Harus masuk ke berita.html
5. **Klik Logo** → Harus kembali ke index.html
6. **Klik MASUK** → Harus masuk ke auth.html
7. **Klik DAFTAR** → Harus masuk ke signup.html

### Dari setiap halaman, test semua link navbar!

---

## 📞 Quick Links

- **Home**: [index.html](index.html)
- **Market**: [market.html](market.html)
- **Academy**: [academy.html](academy.html)
- **Berita**: [berita.html](berita.html)
- **Login**: [auth.html](auth.html)
- **Sign Up**: [signup.html](signup.html)

---

**Navigasi sudah lengkap dan berfungsi dengan baik! 🎉**
