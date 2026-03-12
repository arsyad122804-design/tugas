/**
 * Holdings View
 * Single Responsibility: Menampilkan daftar coin yang dimiliki
 */
class HoldingsView {
    constructor(containerId = 'holdingsContainer') {
        this.containerId = containerId;
    }

    render(holdings, priceMap = {}) {
        const container = document.getElementById(this.containerId);
        if (!container) {
            console.warn(`Holdings container #${this.containerId} not found`);
            return;
        }

        const holdingsArray = Object.entries(holdings);

        if (holdingsArray.length === 0) {
            container.innerHTML = this.renderEmpty();
            return;
        }

        const holdingsHTML = holdingsArray.map(([symbol, holding]) => {
            const currentPrice = priceMap[symbol] || holding.avgPrice;
            const totalValue = holding.amount * currentPrice;
            const profit = totalValue - (holding.amount * holding.avgPrice);
            const profitPercent = ((profit / (holding.amount * holding.avgPrice)) * 100).toFixed(2);
            const isProfit = profit >= 0;

            return this.renderHoldingCard(symbol, holding, currentPrice, totalValue, profit, profitPercent, isProfit);
        }).join('');

        container.innerHTML = `
            <div class="holdings-header">
                <h3>📊 My Holdings</h3>
                <span class="holdings-count">${holdingsArray.length} coins</span>
            </div>
            <div class="holdings-list">
                ${holdingsHTML}
            </div>
        `;
    }

    renderHoldingCard(symbol, holding, currentPrice, totalValue, profit, profitPercent, isProfit) {
        const icon = this.getCoinIcon(symbol);
        const color = this.getCoinColor(symbol);

        return `
            <div class="holding-card" data-symbol="${symbol}">
                <div class="holding-left">
                    <div class="holding-icon" style="background: ${color}">
                        ${icon}
                    </div>
                    <div class="holding-info">
                        <div class="holding-symbol">${symbol}</div>
                        <div class="holding-amount">${holding.amount.toFixed(8)} ${symbol}</div>
                    </div>
                </div>
                <div class="holding-right">
                    <div class="holding-value">$${totalValue.toFixed(2)}</div>
                    <div class="holding-profit ${isProfit ? 'positive' : 'negative'}">
                        ${isProfit ? '▲' : '▼'} $${Math.abs(profit).toFixed(2)} (${profitPercent}%)
                    </div>
                    <div class="holding-price">
                        <span class="price-label">Avg:</span> $${holding.avgPrice.toFixed(2)}
                        <span class="price-separator">|</span>
                        <span class="price-label">Now:</span> $${currentPrice.toFixed(2)}
                    </div>
                </div>
            </div>
        `;
    }

    renderEmpty() {
        return `
            <div class="holdings-empty">
                <div class="empty-icon">📊</div>
                <h3>No Holdings Yet</h3>
                <p>Start investing by buying your first cryptocurrency!</p>
            </div>
        `;
    }

    getCoinIcon(symbol) {
        const icons = {
            'BTC': '₿',
            'ETH': 'Ξ',
            'BNB': 'B',
            'SOL': '◎',
            'XRP': '✕',
            'ADA': '₳',
            'DOGE': 'Ð',
            'DOT': '●',
            'MATIC': 'M',
            'LTC': 'Ł',
            'AVAX': 'A',
            'LINK': 'L',
            'UNI': '🦄',
            'ATOM': 'A',
            'XLM': '*'
        };
        return icons[symbol] || symbol.charAt(0);
    }

    getCoinColor(symbol) {
        const colors = {
            'BTC': '#f7931a',
            'ETH': '#627eea',
            'BNB': '#f3ba2f',
            'SOL': '#9945ff',
            'XRP': '#000000',
            'ADA': '#0033ad',
            'DOGE': '#c2a633',
            'DOT': '#e6007a',
            'MATIC': '#8247e5',
            'LTC': '#345d9d',
            'AVAX': '#e84142',
            'LINK': '#2a5ada',
            'UNI': '#ff007a',
            'ATOM': '#2e3148',
            'XLM': '#000000'
        };
        return colors[symbol] || '#0ea5e9';
    }

    addStyles() {
        if (document.getElementById('holdings-view-styles')) return;

        const style = document.createElement('style');
        style.id = 'holdings-view-styles';
        style.textContent = `
            .holdings-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
                padding: 0 5px;
            }

            .holdings-header h3 {
                font-size: 18px;
                font-weight: 600;
                color: #333;
            }

            .holdings-count {
                font-size: 14px;
                color: #666;
                background: #f0f0f0;
                padding: 4px 12px;
                border-radius: 12px;
            }

            .holdings-list {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }

            .holding-card {
                background: white;
                border-radius: 12px;
                padding: 15px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                transition: all 0.3s;
                cursor: pointer;
            }

            .holding-card:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            }

            .holding-left {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .holding-icon {
                width: 45px;
                height: 45px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 22px;
                font-weight: bold;
            }

            .holding-info {
                display: flex;
                flex-direction: column;
                gap: 4px;
            }

            .holding-symbol {
                font-size: 16px;
                font-weight: 600;
                color: #333;
            }

            .holding-amount {
                font-size: 13px;
                color: #666;
            }

            .holding-right {
                text-align: right;
                display: flex;
                flex-direction: column;
                gap: 4px;
            }

            .holding-value {
                font-size: 18px;
                font-weight: 600;
                color: #333;
            }

            .holding-profit {
                font-size: 13px;
                font-weight: 500;
            }

            .holding-profit.positive {
                color: #10b981;
            }

            .holding-profit.negative {
                color: #ef4444;
            }

            .holding-price {
                font-size: 11px;
                color: #999;
                margin-top: 2px;
            }

            .price-label {
                color: #666;
            }

            .price-separator {
                margin: 0 4px;
                color: #ddd;
            }

            .holdings-empty {
                text-align: center;
                padding: 60px 20px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }

            .empty-icon {
                font-size: 64px;
                margin-bottom: 20px;
                opacity: 0.5;
            }

            .holdings-empty h3 {
                font-size: 20px;
                color: #333;
                margin-bottom: 10px;
            }

            .holdings-empty p {
                font-size: 14px;
                color: #666;
            }

            @media (max-width: 768px) {
                .holding-card {
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 12px;
                }

                .holding-right {
                    width: 100%;
                    text-align: left;
                    flex-direction: row;
                    justify-content: space-between;
                    align-items: center;
                }

                .holding-price {
                    display: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Auto-add styles when loaded
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        const holdingsView = new HoldingsView();
        holdingsView.addStyles();
    });
}
