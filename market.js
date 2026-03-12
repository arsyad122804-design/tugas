// Data cryptocurrency - Diperbanyak
const cryptoData = [
    { rank: 1, name: 'Bitcoin', symbol: 'BTC', icon: '₿', color: '#f7931a', price: 35409.30, change24h: -8.87, change7d: -17.66, marketCap: '692B', hasBuy: true },
    { rank: 2, name: 'Ethereum', symbol: 'ETH', icon: 'Ξ', color: '#627eea', price: 2462.69, change24h: -13.87, change7d: -25.68, marketCap: '296B', hasBuy: true },
    { rank: 3, name: 'Tether', symbol: 'USDT', icon: '₮', color: '#26a17b', price: 1.00, change24h: -0.01, change7d: -0.02, marketCap: '95B', hasBuy: true },
    { rank: 4, name: 'BNB', symbol: 'BNB', icon: 'B', color: '#f3ba2f', price: 349.04, change24h: -18.28, change7d: -29.25, marketCap: '54B', hasBuy: true },
    { rank: 5, name: 'USD Coin', symbol: 'USDC', icon: '$', color: '#2775ca', price: 0.9997, change24h: -0.00, change7d: -0.06, marketCap: '25B', hasBuy: false },
    { rank: 6, name: 'Cardano', symbol: 'ADA', icon: '₳', color: '#0033ad', price: 1.05, change24h: -15.28, change7d: -17.31, marketCap: '37B', hasBuy: false },
    { rank: 7, name: 'Solana', symbol: 'SOL', icon: '◎', color: '#9945ff', price: 100.59, change24h: -19.58, change7d: -30.80, marketCap: '45B', hasBuy: true },
    { rank: 8, name: 'XRP', symbol: 'XRP', icon: '✕', color: '#23292f', price: 0.6055, change24h: -12.38, change7d: -22.30, marketCap: '33B', hasBuy: false },
    { rank: 9, name: 'Terra', symbol: 'LUNA', icon: '🌙', color: '#172852', price: 57.24, change24h: -26.43, change7d: -30.27, marketCap: '23B', hasBuy: true },
    { rank: 10, name: 'Dogecoin', symbol: 'DOGE', icon: 'Ð', color: '#c2a633', price: 0.1312, change24h: -13.86, change7d: -31.82, marketCap: '17B', hasBuy: false },
    { rank: 11, name: 'Polkadot', symbol: 'DOT', icon: '●', color: '#e6007a', price: 17.42, change24h: -21.85, change7d: -36.12, marketCap: '19B', hasBuy: false },
    { rank: 12, name: 'Avalanche', symbol: 'AVAX', icon: '▲', color: '#e84142', price: 78.45, change24h: -16.23, change7d: -28.45, marketCap: '21B', hasBuy: true },
    { rank: 13, name: 'Polygon', symbol: 'MATIC', icon: 'M', color: '#8247e5', price: 1.42, change24h: -14.56, change7d: -24.78, marketCap: '11B', hasBuy: true },
    { rank: 14, name: 'Shiba Inu', symbol: 'SHIB', icon: '🐕', color: '#ffa409', price: 0.00002145, change24h: -17.89, change7d: -33.21, marketCap: '12B', hasBuy: false },
    { rank: 15, name: 'Litecoin', symbol: 'LTC', icon: 'Ł', color: '#345d9d', price: 142.56, change24h: -11.34, change7d: -19.87, marketCap: '10B', hasBuy: true },
    { rank: 16, name: 'Chainlink', symbol: 'LINK', icon: '⬡', color: '#2a5ada', price: 14.23, change24h: -15.67, change7d: -26.43, marketCap: '7B', hasBuy: true },
    { rank: 17, name: 'Uniswap', symbol: 'UNI', icon: '🦄', color: '#ff007a', price: 9.87, change24h: -18.92, change7d: -29.56, marketCap: '6B', hasBuy: false },
    { rank: 18, name: 'Cosmos', symbol: 'ATOM', icon: '⚛', color: '#2e3148', price: 28.34, change24h: -13.45, change7d: -22.11, marketCap: '8B', hasBuy: true },
    { rank: 19, name: 'Algorand', symbol: 'ALGO', icon: 'A', color: '#000000', price: 1.23, change24h: -16.78, change7d: -27.89, marketCap: '8B', hasBuy: false },
    { rank: 20, name: 'VeChain', symbol: 'VET', icon: 'V', color: '#15bdff', price: 0.0567, change24h: -14.23, change7d: -25.67, marketCap: '4B', hasBuy: true },
    { rank: 21, name: 'Tron', symbol: 'TRX', icon: 'T', color: '#eb0029', price: 0.0823, change24h: -9.45, change7d: -18.32, marketCap: '8B', hasBuy: true },
    { rank: 22, name: 'Stellar', symbol: 'XLM', icon: '✦', color: '#14b6e7', price: 0.2456, change24h: -12.67, change7d: -21.45, marketCap: '6B', hasBuy: false },
    { rank: 23, name: 'Monero', symbol: 'XMR', icon: 'ɱ', color: '#ff6600', price: 234.56, change24h: -10.23, change7d: -19.78, marketCap: '4B', hasBuy: true },
    { rank: 24, name: 'EOS', symbol: 'EOS', icon: 'E', color: '#000000', price: 2.34, change24h: -15.89, change7d: -26.54, marketCap: '2B', hasBuy: false },
    { rank: 25, name: 'Aave', symbol: 'AAVE', icon: 'A', color: '#b6509e', price: 156.78, change24h: -17.34, change7d: -28.91, marketCap: '2B', hasBuy: true },
    { rank: 26, name: 'Filecoin', symbol: 'FIL', icon: 'F', color: '#0090ff', price: 23.45, change24h: -13.56, change7d: -24.32, marketCap: '3B', hasBuy: true },
    { rank: 27, name: 'Hedera', symbol: 'HBAR', icon: 'H', color: '#000000', price: 0.1845, change24h: -11.23, change7d: -20.67, marketCap: '4B', hasBuy: false },
    { rank: 28, name: 'Elrond', symbol: 'EGLD', icon: 'E', color: '#000000', price: 178.90, change24h: -16.45, change7d: -27.89, marketCap: '3B', hasBuy: true },
    { rank: 29, name: 'Theta', symbol: 'THETA', icon: 'Θ', color: '#2ab8e6', price: 4.56, change24h: -14.78, change7d: -25.43, marketCap: '5B', hasBuy: false },
    { rank: 30, name: 'Tezos', symbol: 'XTZ', icon: 'ꜩ', color: '#2c7df7', price: 3.89, change24h: -12.34, change7d: -22.56, marketCap: '3B', hasBuy: true },
    { rank: 31, name: 'Bitcoin Cash', symbol: 'BCH', icon: 'B', color: '#8dc351', price: 345.67, change24h: -10.89, change7d: -19.45, marketCap: '7B', hasBuy: true },
    { rank: 32, name: 'Decentraland', symbol: 'MANA', icon: 'M', color: '#ff2d55', price: 2.34, change24h: -18.56, change7d: -30.12, marketCap: '4B', hasBuy: false },
    { rank: 33, name: 'The Sandbox', symbol: 'SAND', icon: 'S', color: '#00adef', price: 3.45, change24h: -19.23, change7d: -31.45, marketCap: '3B', hasBuy: true },
    { rank: 34, name: 'Axie Infinity', symbol: 'AXS', icon: 'A', color: '#0055d5', price: 45.67, change24h: -20.34, change7d: -32.67, marketCap: '3B', hasBuy: true },
    { rank: 35, name: 'Fantom', symbol: 'FTM', icon: 'F', color: '#1969ff', price: 1.89, change24h: -15.67, change7d: -26.89, marketCap: '5B', hasBuy: false },
    { rank: 36, name: 'Harmony', symbol: 'ONE', icon: 'O', color: '#00aee9', price: 0.1234, change24h: -13.45, change7d: -23.78, marketCap: '2B', hasBuy: true },
    { rank: 37, name: 'Near Protocol', symbol: 'NEAR', icon: 'N', color: '#000000', price: 12.34, change24h: -14.89, change7d: -25.34, marketCap: '8B', hasBuy: true },
    { rank: 38, name: 'Flow', symbol: 'FLOW', icon: 'F', color: '#00ef8b', price: 8.90, change24h: -16.23, change7d: -27.56, marketCap: '2B', hasBuy: false },
    { rank: 39, name: 'ApeCoin', symbol: 'APE', icon: '🦍', color: '#0f52ff', price: 11.23, change24h: -17.89, change7d: -29.12, marketCap: '3B', hasBuy: true },
    { rank: 40, name: 'Quant', symbol: 'QNT', icon: 'Q', color: '#000000', price: 156.78, change24h: -11.56, change7d: -20.89, marketCap: '2B', hasBuy: false }
];

let previousPrices = {};
let filteredData = [...cryptoData];

// Portfolio data
let portfolio = {
    totalBalance: 0,
    availableCash: 0,
    investedAmount: 0
};

// User holdings - menyimpan berapa banyak coin yang dimiliki
let userHoldings = {}; // Format: { 'BTC': 0.5, 'ETH': 2.3, ... }

// Load holdings from localStorage
function loadHoldings() {
    const savedHoldings = localStorage.getItem('userHoldings');
    if (savedHoldings) {
        userHoldings = JSON.parse(savedHoldings);
    }
}

// Calculate total invested amount based on current prices
function calculateInvestedAmount() {
    let total = 0;
    
    for (const symbol in userHoldings) {
        const amount = userHoldings[symbol];
        const coinData = cryptoData.find(c => c.symbol === symbol);
        
        if (coinData && amount > 0) {
            total += amount * coinData.price;
        }
    }
    
    return total;
}

// Calculate total balance (cash + invested)
function calculateTotalBalance() {
    return portfolio.availableCash + calculateInvestedAmount();
}

// Animate counter function
function animateCounter(element, start, end, duration = 1000) {
    if (!element) return;
    
    const range = end - start;
    const increment = range / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        element.textContent = '$' + current.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }, 16);
}

// Check if user is logged in
function checkUserLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const availableCash = localStorage.getItem('availableCash');
    
    if (isLoggedIn === 'true') {
        portfolio.availableCash = availableCash ? parseFloat(availableCash) : 0;
        
        // Load holdings
        loadHoldings();
        
        // Calculate invested amount based on current prices
        portfolio.investedAmount = calculateInvestedAmount();
        
        // Calculate total balance dynamically
        portfolio.totalBalance = calculateTotalBalance();
    }
}

// Update portfolio display
function updatePortfolioDisplay(animate = false) {
    const totalElement = document.getElementById('portfolioTotal');
    const cashElement = document.getElementById('portfolioCash');
    const investedElement = document.getElementById('portfolioInvested');
    
    if (animate) {
        // Get previous values
        const prevTotal = parseFloat(totalElement.textContent.replace(/[$,]/g, '')) || 0;
        const prevCash = parseFloat(cashElement.textContent.replace(/[$,]/g, '')) || 0;
        const prevInvested = parseFloat(investedElement.textContent.replace(/[$,]/g, '')) || 0;
        
        // Animate to new values
        animateCounter(totalElement, prevTotal, portfolio.totalBalance, 800);
        animateCounter(cashElement, prevCash, portfolio.availableCash, 800);
        animateCounter(investedElement, prevInvested, portfolio.investedAmount, 800);
    } else {
        // Direct update without animation
        totalElement.textContent = '$' + portfolio.totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2});
        cashElement.textContent = '$' + portfolio.availableCash.toLocaleString('en-US', {minimumFractionDigits: 2});
        investedElement.textContent = '$' + portfolio.investedAmount.toLocaleString('en-US', {minimumFractionDigits: 2});
    }
}

// Open deposit modal
function openDepositModal() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (isLoggedIn !== 'true') {
        alert('Silakan login terlebih dahulu!');
        window.location.href = 'auth.html';
        return;
    }
    
    // Update available withdraw amount
    document.getElementById('availableWithdraw').textContent = portfolio.availableCash.toLocaleString('en-US', {minimumFractionDigits: 2});
    
    document.getElementById('depositModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close deposit modal
function closeDepositModal() {
    document.getElementById('depositModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('depositAmount').value = '';
    document.getElementById('withdrawAmount').value = '';
    
    // Reset selected payment
    document.querySelectorAll('.payment-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    selectedPayment = null;
}

// Switch deposit tab
function switchDepositTab(tab) {
    const tabDeposit = document.getElementById('tabDeposit');
    const tabWithdraw = document.getElementById('tabWithdraw');
    const depositContent = document.getElementById('depositContent');
    const withdrawContent = document.getElementById('withdrawContent');
    
    if (tab === 'deposit') {
        tabDeposit.classList.add('active');
        tabWithdraw.classList.remove('active');
        depositContent.classList.remove('hidden');
        withdrawContent.classList.add('hidden');
    } else {
        tabDeposit.classList.remove('active');
        tabWithdraw.classList.add('active');
        depositContent.classList.add('hidden');
        withdrawContent.classList.remove('hidden');
    }
    
    // Reset selected payment
    document.querySelectorAll('.payment-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    selectedPayment = null;
}

// Select payment method
let selectedPayment = null;

function selectPayment(method) {
    selectedPayment = method;
    
    // Remove all selected class
    document.querySelectorAll('.payment-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Add selected class to clicked button
    event.target.closest('.payment-btn').classList.add('selected');
}

// Confirm deposit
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

    // Update portfolio
    portfolio.totalBalance += amount;
    portfolio.availableCash += amount;

    // Save to localStorage
    localStorage.setItem('userBalance', portfolio.totalBalance.toString());
    localStorage.setItem('availableCash', portfolio.availableCash.toString());
    localStorage.setItem('investedAmount', portfolio.investedAmount.toString());

    // Update display
    updatePortfolioDisplay(true);

    alert(`✅ Deposit berhasil!\n\nMetode: ${selectedPayment}\nJumlah: $${amount.toLocaleString('en-US', {minimumFractionDigits: 2})}\n\nTotal Saldo: $${portfolio.totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2})}`);

    closeDepositModal();
}


// Confirm withdraw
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
    
    if (amount > portfolio.availableCash) {
        alert(`❌ Saldo tidak cukup!\n\nSaldo tersedia: $${portfolio.availableCash.toLocaleString('en-US', {minimumFractionDigits: 2})}`);
        return;
    }
    
    // Update portfolio
    portfolio.totalBalance -= amount;
    portfolio.availableCash -= amount;
    
    // Save to localStorage
    localStorage.setItem('userBalance', portfolio.totalBalance.toString());
    localStorage.setItem('availableCash', portfolio.availableCash.toString());
    localStorage.setItem('investedAmount', portfolio.investedAmount.toString());
    
    // Update display
    updatePortfolioDisplay(true);
    
    alert(`✅ Penarikan berhasil!\n\nMetode: ${selectedPayment}\nJumlah: $${amount.toLocaleString('en-US', {minimumFractionDigits: 2})}\n\nSisa Saldo: $${portfolio.totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2})}\n\nDana akan dikirim ke ${selectedPayment} Anda dalam 1-3 hari kerja.`);
    
    closeDepositModal();
}

// Render table
function renderTable(dataToRender = filteredData) {
    const tbody = document.getElementById('marketTableBody');
    tbody.innerHTML = '';
    
    if (dataToRender.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 40px; color: #666;">No cryptocurrency found</td></tr>';
        return;
    }
    
    dataToRender.forEach(crypto => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <span class="star-icon" onclick="toggleStar(this)">☆</span>
            </td>
            <td>${crypto.rank}</td>
            <td>
                <div class="coin-info">
                    <div class="coin-icon" style="background: ${crypto.color}">
                        <img 
                            src="https://cryptoicons.org/api/icon/${crypto.symbol.toLowerCase()}/32" 
                            alt="${crypto.symbol}"
                            loading="lazy"
                            onerror="this.onerror=null; this.style.display='none'; this.parentElement.textContent='${crypto.icon}'"
                        >
                    </div>
                    <div class="coin-name">
                        <strong>${crypto.name}</strong>
                        <span>${crypto.symbol}</span>
                    </div>
                    ${crypto.hasBuy ? '<span class="buy-badge">Buy</span>' : ''}
                </div>
            </td>
            <td class="price" data-symbol="${crypto.symbol}">$${crypto.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 6})}</td>
            <td class="change ${crypto.change24h >= 0 ? 'positive' : 'negative'}" data-change24="${crypto.symbol}">${Math.abs(crypto.change24h).toFixed(2)}%</td>
            <td class="change ${crypto.change7d >= 0 ? 'positive' : 'negative'}" data-change7d="${crypto.symbol}">${Math.abs(crypto.change7d).toFixed(2)}%</td>
            <td class="market-cap">$${crypto.marketCap}</td>
            <td><button class="btn-buy" onclick="buyCrypto('${crypto.symbol}')">Buy</button></td>
        `;
        tbody.appendChild(row);
        
        // Simpan harga awal
        previousPrices[crypto.symbol] = crypto.price;
    });
}

// Search function
function searchCrypto(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredData = [...cryptoData];
    } else {
        filteredData = cryptoData.filter(crypto => 
            crypto.name.toLowerCase().includes(searchTerm) || 
            crypto.symbol.toLowerCase().includes(searchTerm)
        );
    }
    
    renderTable(filteredData);
}

// Toggle star favorite
function toggleStar(element) {
    if (element.textContent === '☆') {
        element.textContent = '★';
        element.classList.add('active');
    } else {
        element.textContent = '☆';
        element.classList.remove('active');
    }
}

// Update prices dengan animasi
function updatePrices() {
    cryptoData.forEach(crypto => {
        // Random perubahan harga antara -2% sampai +2%
        const changePercent = (Math.random() - 0.5) * 4;
        const oldPrice = crypto.price;
        crypto.price = crypto.price * (1 + changePercent / 100);
        
        // Update perubahan 24h dan 7d
        const change24Adjustment = (Math.random() - 0.5) * 0.5;
        crypto.change24h += change24Adjustment;
        
        const change7dAdjustment = (Math.random() - 0.5) * 0.3;
        crypto.change7d += change7dAdjustment;
        
        // Update tampilan hanya jika coin ada di filtered data
        if (filteredData.find(c => c.symbol === crypto.symbol)) {
            const priceElement = document.querySelector(`[data-symbol="${crypto.symbol}"]`);
            const change24Element = document.querySelector(`[data-change24="${crypto.symbol}"]`);
            const change7dElement = document.querySelector(`[data-change7d="${crypto.symbol}"]`);
            
            if (priceElement) {
                // Animasi berdasarkan naik/turun
                if (crypto.price > oldPrice) {
                    priceElement.classList.remove('price-down');
                    priceElement.classList.add('price-up');
                } else if (crypto.price < oldPrice) {
                    priceElement.classList.remove('price-up');
                    priceElement.classList.add('price-down');
                }
                
                // Update harga
                priceElement.textContent = '$' + crypto.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 6});
                
                // Hapus class animasi setelah selesai
                setTimeout(() => {
                    priceElement.classList.remove('price-up', 'price-down');
                }, 500);
            }
            
            // Update 24h change
            if (change24Element) {
                change24Element.className = 'change ' + (crypto.change24h >= 0 ? 'positive' : 'negative');
                change24Element.textContent = Math.abs(crypto.change24h).toFixed(2) + '%';
            }
            
            // Update 7d change
            if (change7dElement) {
                change7dElement.className = 'change ' + (crypto.change7d >= 0 ? 'positive' : 'negative');
                change7dElement.textContent = Math.abs(crypto.change7d).toFixed(2) + '%';
            }
        }
    });
    
    // Recalculate portfolio based on new prices
    const oldTotal = portfolio.totalBalance;
    const oldInvested = portfolio.investedAmount;
    
    portfolio.investedAmount = calculateInvestedAmount();
    portfolio.totalBalance = calculateTotalBalance();
    
    // Update display if values changed
    if (Math.abs(oldTotal - portfolio.totalBalance) > 0.01 || Math.abs(oldInvested - portfolio.investedAmount) > 0.01) {
        updatePortfolioDisplay(false); // No animation for price updates
    }
}

// Buy crypto function
function buyCrypto(symbol) {
    // Redirect ke halaman trading
    window.location.href = `trading.html?symbol=${symbol}`;
}

// Initialize
checkUserLogin();
renderTable();

// Update portfolio display
updatePortfolioDisplay(true);

// Event listener untuk search
document.getElementById('searchInput').addEventListener('input', (e) => {
    searchCrypto(e.target.value);
});

// Update harga setiap 3 detik
setInterval(updatePrices, 3000);

