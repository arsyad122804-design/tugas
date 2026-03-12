/**
 * Integration Layer
 * Bridges legacy code with SOLID architecture
 * Maintains backward compatibility
 */

// Override executeTrade function if it exists
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        // Wait for app to initialize
        setTimeout(() => {
            if (window.cryptoApp) {
                console.log('✅ Integration layer active');
                
                // Override global functions if they exist
                if (typeof executeTrade !== 'undefined') {
                    window.executeTrade_original = window.executeTrade;
                }
                if (typeof confirmDeposit !== 'undefined') {
                    window.confirmDeposit_original = window.confirmDeposit;
                }
                if (typeof confirmWithdraw !== 'undefined') {
                    window.confirmWithdraw_original = window.confirmWithdraw;
                }
            }
        }, 100);
    });
}

// Helper function to integrate with existing UI
function integrateWithSOLID() {
    if (!window.cryptoApp) {
        console.warn('⚠️ SOLID app not initialized yet');
        return false;
    }
    return true;
}

// Buy/Sell Integration
function executeTrade_SOLID() {
    if (!integrateWithSOLID()) return;
    
    const symbol = window.currentCoin?.symbol;
    const amount = parseFloat(document.getElementById('tradeAmount')?.value || 0);
    const tradeType = window.tradeType || 'buy';
    
    if (!symbol || !amount || amount <= 0) {
        alert('❌ Invalid trade parameters');
        return;
    }
    
    let result;
    if (tradeType === 'buy') {
        result = window.cryptoApp.buy(symbol, amount);
    } else {
        result = window.cryptoApp.sell(symbol, amount);
    }
    
    if (result.success) {
        alert(`✅ ${result.message}`);
        if (typeof closeTradeModal === 'function') {
            closeTradeModal();
        }
    } else {
        alert(`❌ ${result.message}`);
    }
}

// Deposit Integration
function confirmDeposit_SOLID() {
    if (!integrateWithSOLID()) return;
    
    const amount = parseFloat(document.getElementById('depositAmount')?.value || 0);
    const paymentMethod = window.selectedPayment;
    
    if (!paymentMethod) {
        alert('❌ Pilih metode pembayaran terlebih dahulu!');
        return;
    }
    
    if (!amount || amount <= 0) {
        alert('❌ Masukkan jumlah deposit yang valid!');
        return;
    }
    
    if (amount < 10) {
        alert('❌ Minimal deposit adalah $10.00');
        return;
    }
    
    const result = window.cryptoApp.deposit(amount, paymentMethod);
    
    if (result.success) {
        alert(`✅ ${result.message}`);
        if (typeof closeDepositModal === 'function') {
            closeDepositModal();
        }
    } else {
        alert(`❌ ${result.message}`);
    }
}

// Withdraw Integration
function confirmWithdraw_SOLID() {
    if (!integrateWithSOLID()) return;
    
    const amount = parseFloat(document.getElementById('withdrawAmount')?.value || 0);
    const paymentMethod = window.selectedPayment;
    
    if (!paymentMethod) {
        alert('❌ Pilih metode penarikan terlebih dahulu!');
        return;
    }
    
    if (!amount || amount <= 0) {
        alert('❌ Masukkan jumlah penarikan yang valid!');
        return;
    }
    
    const result = window.cryptoApp.withdraw(amount, paymentMethod);
    
    if (result.success) {
        alert(`✅ ${result.message}`);
        if (typeof closeDepositModal === 'function') {
            closeDepositModal();
        }
    } else {
        alert(`❌ ${result.message}`);
    }
}

// Export for use in HTML
if (typeof window !== 'undefined') {
    window.executeTrade_SOLID = executeTrade_SOLID;
    window.confirmDeposit_SOLID = confirmDeposit_SOLID;
    window.confirmWithdraw_SOLID = confirmWithdraw_SOLID;
}
