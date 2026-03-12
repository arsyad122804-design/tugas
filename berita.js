// Data berita cryptocurrency
const newsData = [
    {
        id: 1,
        title: 'Bitcoin Mencapai All-Time High Baru di $70,000',
        excerpt: 'Bitcoin mencatatkan rekor tertinggi sepanjang masa dengan menembus level $70,000 untuk pertama kalinya dalam sejarah, didorong oleh adopsi institusional yang meningkat.',
        category: 'Bitcoin',
        icon: '₿',
        image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800',
        date: '10 Mar 2026',
        readTime: '5 min',
        featured: true
    },
    {
        id: 2,
        title: 'Ethereum 2.0 Upgrade Selesai, Gas Fee Turun 90%',
        excerpt: 'Upgrade Ethereum 2.0 berhasil diselesaikan dengan sukses, menghasilkan penurunan biaya transaksi hingga 90% dan peningkatan kecepatan jaringan.',
        category: 'Ethereum',
        icon: 'Ξ',
        image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800',
        date: '9 Mar 2026',
        readTime: '4 min',
        featured: false
    },
    {
        id: 3,
        title: 'Regulasi Crypto Baru di Indonesia Mulai Berlaku',
        excerpt: 'Pemerintah Indonesia resmi memberlakukan regulasi baru untuk cryptocurrency yang memberikan kepastian hukum bagi investor dan platform trading.',
        category: 'Regulasi',
        icon: '⚖️',
        image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
        date: '8 Mar 2026',
        readTime: '6 min',
        featured: false
    },
    {
        id: 4,
        title: 'NFT Gaming Meledak, Axie Infinity Raih 10 Juta User',
        excerpt: 'Platform gaming berbasis NFT Axie Infinity mencapai milestone 10 juta pengguna aktif, menandai era baru play-to-earn gaming.',
        category: 'NFT',
        icon: '🎮',
        image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800',
        date: '7 Mar 2026',
        readTime: '5 min',
        featured: false
    },
    {
        id: 5,
        title: 'Solana Network Upgrade Tingkatkan Performa 40%',
        excerpt: 'Jaringan Solana meluncurkan upgrade terbaru yang meningkatkan throughput transaksi hingga 40% dan mengurangi downtime.',
        category: 'Solana',
        icon: '◎',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
        date: '6 Mar 2026',
        readTime: '4 min',
        featured: false
    },
    {
        id: 6,
        title: 'DeFi Total Value Locked Capai $200 Miliar',
        excerpt: 'Ekosistem DeFi mencatat pertumbuhan signifikan dengan total value locked mencapai $200 miliar, naik 150% dari tahun lalu.',
        category: 'DeFi',
        icon: '💰',
        image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800',
        date: '5 Mar 2026',
        readTime: '5 min',
        featured: false
    },
    {
        id: 7,
        title: 'Cardano Smart Contract Adoption Meningkat Pesat',
        excerpt: 'Adopsi smart contract di jaringan Cardano meningkat 300% dalam kuartal terakhir dengan lebih dari 1000 dApps diluncurkan.',
        category: 'Cardano',
        icon: '₳',
        image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800',
        date: '4 Mar 2026',
        readTime: '4 min',
        featured: false
    },
    {
        id: 8,
        title: 'Metaverse Token Rally, MANA dan SAND Naik 50%',
        excerpt: 'Token metaverse seperti Decentraland (MANA) dan The Sandbox (SAND) mengalami kenaikan harga hingga 50% seiring meningkatnya minat investor.',
        category: 'Metaverse',
        icon: '🌐',
        image: 'https://images.unsplash.com/photo-1636690598896-0d96b7c7e00a?w=800',
        date: '3 Mar 2026',
        readTime: '5 min',
        featured: false
    },
    {
        id: 9,
        title: 'Binance Luncurkan Layanan Staking Baru',
        excerpt: 'Binance memperkenalkan produk staking baru dengan APY hingga 20% untuk berbagai cryptocurrency populer.',
        category: 'Exchange',
        icon: '🏦',
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
        date: '2 Mar 2026',
        readTime: '3 min',
        featured: false
    },
    {
        id: 10,
        title: 'Whale Alert: Transfer Bitcoin Senilai $1 Miliar',
        excerpt: 'Transaksi besar Bitcoin senilai lebih dari $1 miliar terdeteksi, memicu spekulasi pergerakan harga di pasar.',
        category: 'Market',
        icon: '🐋',
        image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800',
        date: '1 Mar 2026',
        readTime: '4 min',
        featured: false
    },
    {
        id: 11,
        title: 'Layer 2 Solutions Kurangi Biaya Ethereum 95%',
        excerpt: 'Solusi Layer 2 seperti Arbitrum dan Optimism berhasil mengurangi biaya transaksi Ethereum hingga 95%.',
        category: 'Technology',
        icon: '⚡',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        date: '28 Feb 2026',
        readTime: '5 min',
        featured: false
    },
    {
        id: 12,
        title: 'Crypto Adoption di Asia Tenggara Tumbuh 400%',
        excerpt: 'Adopsi cryptocurrency di kawasan Asia Tenggara meningkat drastis 400% dalam setahun terakhir.',
        category: 'Adoption',
        icon: '📈',
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800',
        date: '27 Feb 2026',
        readTime: '6 min',
        featured: false
    }
];

// Render featured news
function renderFeaturedNews() {
    const featuredContainer = document.getElementById('featuredNews');
    const featured = newsData.find(news => news.featured);
    
    if (featured) {
        featuredContainer.innerHTML = `
            <div class="featured-card" onclick="openNews(${featured.id})">
                <div class="featured-image">
                    <img src="${featured.image}" alt="${featured.title}" onerror="this.parentElement.innerHTML='${featured.icon}'">
                </div>
                <div class="featured-content">
                    <span class="featured-badge">${featured.category}</span>
                    <h2>${featured.title}</h2>
                    <p>${featured.excerpt}</p>
                    <div class="featured-meta">
                        <span class="news-date">📅 ${featured.date}</span>
                        <span class="news-read-time">⏱️ ${featured.readTime} read</span>
                    </div>
                </div>
            </div>
        `;
    }
}

// Render news grid
function renderNewsGrid() {
    const newsGrid = document.getElementById('newsGrid');
    const regularNews = newsData.filter(news => !news.featured);
    
    newsGrid.innerHTML = regularNews.map(news => `
        <div class="news-card" onclick="openNews(${news.id})">
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}" onerror="this.parentElement.innerHTML='${news.icon}'">
            </div>
            <div class="news-content">
                <span class="news-category">${news.category}</span>
                <h3>${news.title}</h3>
                <p>${news.excerpt}</p>
                <div class="news-meta">
                    <span class="news-date">📅 ${news.date}</span>
                    <span class="news-read-time">⏱️ ${news.readTime}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Open news detail
function openNews(id) {
    const news = newsData.find(n => n.id === id);
    if (news) {
        alert(`Opening news: ${news.title}\n\nFitur detail berita akan segera hadir!`);
        // Di sini bisa redirect ke halaman detail berita
        // window.location.href = `news-detail.html?id=${id}`;
    }
}

// Initialize
renderFeaturedNews();
renderNewsGrid();
