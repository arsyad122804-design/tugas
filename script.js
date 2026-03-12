// Typing Animation Effect
function typeWriter() {
    const text = "Buka Gerbang Investasi\nKripto Aman & Resmi!";
    const typingElement = document.getElementById('typing-text');
    const cursor = document.querySelector('.typing-cursor');
    let charIndex = 0;
    let currentText = '';
    
    function type() {
        if (charIndex < text.length) {
            const char = text.charAt(charIndex);
            
            // Handle line break
            if (char === '\n') {
                currentText += '<br>';
            } else {
                currentText += char;
            }
            
            typingElement.innerHTML = currentText;
            charIndex++;
            
            // Random typing speed for more natural effect
            const typingSpeed = Math.random() * 100 + 50;
            setTimeout(type, typingSpeed);
        } else {
            // Hide cursor after typing is complete
            setTimeout(() => {
                cursor.style.display = 'none';
            }, 500);
        }
    }
    
    type();
}

// Auto scroll animation untuk phone screen
const appContent = document.getElementById('appContent');
let scrollDirection = 1;
let scrollPosition = 0;

function autoScroll() {
    scrollPosition += scrollDirection * 0.5;
    
    if (scrollPosition >= appContent.scrollHeight - appContent.clientHeight) {
        scrollDirection = -1;
    } else if (scrollPosition <= 0) {
        scrollDirection = 1;
    }
    
    appContent.scrollTop = scrollPosition;
}

// Mulai auto scroll setelah 2 detik
setTimeout(() => {
    setInterval(autoScroll, 30);
}, 2000);

// Counter animation untuk view downloader
function animateCounter() {
    const counter = document.getElementById('counter');
    const target = 500;
    const duration = 3000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        counter.textContent = Math.floor(current);
    }, duration / steps);
}

// Jalankan counter animation saat halaman dimuat
window.addEventListener('load', () => {
    typeWriter(); // Start typing animation
    animateCounter();
});

// Click handler untuk coin items - navigasi ke halaman detail
const coinItems = document.querySelectorAll('.coin-item');
coinItems.forEach(item => {
    item.addEventListener('click', function() {
        const coinName = this.dataset.coin;
        // Animasi klik
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
            // Navigasi ke halaman pembelian
            showPurchasePage(coinName);
        }, 100);
    });
});

// Fungsi untuk menampilkan halaman pembelian
function showPurchasePage(coinName) {
    const appContent = document.getElementById('appContent');
    
    // Simpan konten asli
    const originalContent = appContent.innerHTML;
    
    // Buat halaman pembelian
    appContent.innerHTML = `
        <div class="purchase-page">
            <div class="purchase-header">
                <button class="back-btn" onclick="goBack()">← Back</button>
                <h3>${coinName.toUpperCase()}</h3>
            </div>
            <div class="purchase-content">
                <div class="coin-chart">
                    <div class="chart-placeholder">
                        <canvas id="priceChart"></canvas>
                    </div>
                    <div class="current-price">
                        <h2>Rp 15,842</h2>
                        <span class="price-change negative">-2.5%</span>
                    </div>
                </div>
                
                <div class="purchase-form">
                    <div class="form-group">
                        <label>Jumlah</label>
                        <input type="number" placeholder="0.00" class="form-input">
                    </div>
                    
                    <div class="form-group">
                        <label>Total (IDR)</label>
                        <input type="number" placeholder="0" class="form-input">
                    </div>
                    
                    <div class="quick-amounts">
                        <button class="quick-btn">25%</button>
                        <button class="quick-btn">50%</button>
                        <button class="quick-btn">75%</button>
                        <button class="quick-btn">100%</button>
                    </div>
                    
                    <button class="btn-buy">Beli ${coinName.toUpperCase()}</button>
                    <button class="btn-sell">Jual ${coinName.toUpperCase()}</button>
                </div>
                
                <div class="coin-info-section">
                    <h4>Tentang ${coinName.toUpperCase()}</h4>
                    <p>Cryptocurrency adalah aset digital yang menggunakan teknologi blockchain untuk keamanan transaksi.</p>
                </div>
            </div>
        </div>
    `;
    
    // Scroll ke atas
    appContent.scrollTop = 0;
    
    // Simpan konten asli untuk kembali
    window.originalContent = originalContent;
    
    // Gambar chart sederhana
    drawSimpleChart();
}

// Fungsi untuk kembali ke halaman utama
function goBack() {
    const appContent = document.getElementById('appContent');
    appContent.innerHTML = window.originalContent;
    
    // Re-attach event listeners
    const coinItems = document.querySelectorAll('.coin-item');
    coinItems.forEach(item => {
        item.addEventListener('click', function() {
            const coinName = this.dataset.coin;
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
                showPurchasePage(coinName);
            }, 100);
        });
    });
}

// Fungsi untuk menggambar chart sederhana
function drawSimpleChart() {
    const canvas = document.getElementById('priceChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 320;
    canvas.height = 150;
    
    // Generate random price data
    const points = [];
    for (let i = 0; i < 50; i++) {
        points.push(Math.random() * 80 + 35);
    }
    
    // Draw line chart
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    points.forEach((point, index) => {
        const x = (index / points.length) * canvas.width;
        const y = canvas.height - point;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Fill area under line
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
    ctx.fill();
}

// Buat logo placeholder jika belum ada
window.addEventListener('load', () => {
    const logo = document.getElementById('logo');
    if (!logo.src || logo.src.includes('logo.png')) {
        // Buat SVG logo sederhana
        const svg = `
            <svg width="50" height="50" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
                <circle cx="25" cy="25" r="23" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
                <path d="M15 30 L25 15 L35 30 M20 25 L30 25" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
            </svg>
        `;
        logo.outerHTML = svg;
    }
});

// Buat avatar placeholders
document.querySelectorAll('.avatar').forEach((avatar, index) => {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];
    avatar.style.background = colors[index % colors.length];
});
