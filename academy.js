// Data kursus pembelajaran
const coursesData = [
    {
        id: 1,
        title: 'Pengenalan Cryptocurrency untuk Pemula',
        description: 'Pelajari dasar-dasar cryptocurrency, blockchain, dan bagaimana cara kerjanya dari nol.',
        level: 'beginner',
        duration: '2 jam',
        lessons: 8,
        image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800',
        category: 'Dasar'
    },
    {
        id: 2,
        title: 'Cara Membuat dan Menggunakan Wallet Crypto',
        description: 'Tutorial lengkap membuat wallet, menyimpan crypto dengan aman, dan melakukan transaksi.',
        level: 'beginner',
        duration: '1.5 jam',
        lessons: 6,
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800',
        category: 'Keamanan'
    },
    {
        id: 3,
        title: 'Memahami Bitcoin: Mata Uang Digital Pertama',
        description: 'Sejarah Bitcoin, cara kerja mining, dan mengapa Bitcoin menjadi aset digital paling populer.',
        level: 'beginner',
        duration: '2.5 jam',
        lessons: 10,
        image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800',
        category: 'Bitcoin'
    },
    {
        id: 4,
        title: 'Ethereum dan Smart Contracts',
        description: 'Pelajari Ethereum, smart contracts, dan bagaimana mereka mengubah dunia blockchain.',
        level: 'intermediate',
        duration: '3 jam',
        lessons: 12,
        image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800',
        category: 'Ethereum'
    },
    {
        id: 5,
        title: 'Trading Crypto untuk Pemula',
        description: 'Dasar-dasar trading cryptocurrency, jenis order, dan strategi trading sederhana.',
        level: 'beginner',
        duration: '3 jam',
        lessons: 15,
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
        category: 'Trading'
    },
    {
        id: 6,
        title: 'Membaca Chart dan Candlestick',
        description: 'Belajar membaca chart trading, memahami candlestick pattern, dan analisis teknikal dasar.',
        level: 'intermediate',
        duration: '2.5 jam',
        lessons: 10,
        image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800',
        category: 'Analisis'
    },
    {
        id: 7,
        title: 'DeFi: Decentralized Finance Explained',
        description: 'Memahami DeFi, yield farming, liquidity pools, dan cara menghasilkan passive income.',
        level: 'intermediate',
        duration: '3.5 jam',
        lessons: 14,
        image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800',
        category: 'DeFi'
    },
    {
        id: 8,
        title: 'NFT: Non-Fungible Tokens untuk Pemula',
        description: 'Apa itu NFT, cara membeli dan menjual NFT, dan peluang di dunia NFT.',
        level: 'beginner',
        duration: '2 jam',
        lessons: 8,
        image: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=800',
        category: 'NFT'
    },
    {
        id: 9,
        title: 'Strategi Trading: Scalping & Day Trading',
        description: 'Teknik scalping dan day trading untuk profit jangka pendek dengan risk management.',
        level: 'advanced',
        duration: '4 jam',
        lessons: 18,
        image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800',
        category: 'Trading'
    },
    {
        id: 10,
        title: 'Analisis Teknikal Lanjutan',
        description: 'Indikator trading lanjutan, Fibonacci, Elliott Wave, dan strategi profesional.',
        level: 'advanced',
        duration: '5 jam',
        lessons: 20,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
        category: 'Analisis'
    },
    {
        id: 11,
        title: 'Risk Management & Portfolio Management',
        description: 'Cara mengelola risiko, diversifikasi portfolio, dan strategi investasi jangka panjang.',
        level: 'intermediate',
        duration: '3 jam',
        lessons: 12,
        image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800',
        category: 'Management'
    },
    {
        id: 12,
        title: 'Staking dan Passive Income di Crypto',
        description: 'Cara mendapatkan passive income melalui staking, lending, dan yield farming.',
        level: 'intermediate',
        duration: '2.5 jam',
        lessons: 10,
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800',
        category: 'Investasi'
    },
    {
        id: 13,
        title: 'Keamanan Crypto: Hindari Scam & Hack',
        description: 'Tips keamanan, mengenali scam, phishing, dan cara melindungi aset crypto Anda.',
        level: 'beginner',
        duration: '1.5 jam',
        lessons: 7,
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800',
        category: 'Keamanan'
    },
    {
        id: 14,
        title: 'Altcoins: Investasi di Luar Bitcoin',
        description: 'Mengenal altcoin populer, cara riset project, dan strategi investasi altcoin.',
        level: 'intermediate',
        duration: '3 jam',
        lessons: 13,
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
        category: 'Investasi'
    },
    {
        id: 15,
        title: 'Fundamental Analysis untuk Crypto',
        description: 'Cara menganalisis project crypto, tokenomics, whitepaper, dan team development.',
        level: 'advanced',
        duration: '4 jam',
        lessons: 16,
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        category: 'Analisis'
    }
];

let currentFilter = 'all';

// Render courses
function renderCourses(filter = 'all') {
    const coursesGrid = document.getElementById('coursesGrid');
    
    let filteredCourses = coursesData;
    if (filter !== 'all') {
        filteredCourses = coursesData.filter(course => course.level === filter);
    }
    
    coursesGrid.innerHTML = filteredCourses.map(course => `
        <div class="course-card" onclick="openCourse(${course.id})">
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}">
            </div>
            <div class="course-content">
                <span class="course-level level-${course.level}">
                    ${course.level === 'beginner' ? 'Pemula' : course.level === 'intermediate' ? 'Menengah' : 'Lanjutan'}
                </span>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-meta">
                    <span class="course-duration">⏱️ ${course.duration}</span>
                    <span class="course-lessons">📚 ${course.lessons} lessons</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter courses
function filterCourses(level) {
    currentFilter = level;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Render filtered courses
    renderCourses(level);
}

// Open course detail
function openCourse(id) {
    const course = coursesData.find(c => c.id === id);
    if (course) {
        alert(`Membuka kursus: ${course.title}\n\nLevel: ${course.level}\nDurasi: ${course.duration}\nLessons: ${course.lessons}\n\nFitur detail kursus akan segera hadir!`);
        // Di sini bisa redirect ke halaman detail kursus
        // window.location.href = `course-detail.html?id=${id}`;
    }
}

// Initialize
renderCourses();
