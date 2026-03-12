/**
 * Portfolio View
 * Single Responsibility: Mengelola tampilan UI portfolio
 */
class PortfolioView {
    constructor(elementIds = {}) {
        this.elements = {
            total: elementIds.total || 'portfolioTotal',
            cash: elementIds.cash || 'portfolioCash',
            invested: elementIds.invested || 'portfolioInvested'
        };
    }

    render(portfolio, animate = true) {
        const { totalBalance, availableCash, investedAmount } = portfolio;

        if (animate) {
            this.animateValue(this.elements.total, totalBalance);
            this.animateValue(this.elements.cash, availableCash);
            this.animateValue(this.elements.invested, investedAmount);
        } else {
            this.setValue(this.elements.total, totalBalance);
            this.setValue(this.elements.cash, availableCash);
            this.setValue(this.elements.invested, investedAmount);
        }
    }

    setValue(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = this.formatCurrency(value);
        }
    }

    animateValue(elementId, targetValue, duration = 800) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const startValue = this.parseValue(element.textContent);
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + (targetValue - startValue) * easeOut;

            element.textContent = this.formatCurrency(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = this.formatCurrency(targetValue);
            }
        };

        requestAnimationFrame(animate);
    }

    parseValue(text) {
        // Remove currency symbols and parse
        return parseFloat(text.replace(/[^0-9.-]/g, '')) || 0;
    }

    formatCurrency(value) {
        return `$${value.toFixed(2)}`;
    }

    showSuccess(message) {
        // Optional: Show success notification
        console.log('✅', message);
    }

    showError(message) {
        // Optional: Show error notification
        console.error('❌', message);
    }
}
