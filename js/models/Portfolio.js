/**
 * Portfolio Model
 * Single Responsibility: Mengelola data portfolio (balance, cash, invested)
 */
class Portfolio {
    constructor(initialCash = 0) {
        this.availableCash = initialCash;
        this.investedAmount = 0;
    }

    get totalBalance() {
        return this.availableCash + this.investedAmount;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error('Deposit amount must be positive');
        }
        this.availableCash += amount;
    }

    withdraw(amount) {
        if (amount <= 0) {
            throw new Error('Withdraw amount must be positive');
        }
        if (amount > this.availableCash) {
            throw new Error('Insufficient cash balance');
        }
        this.availableCash -= amount;
    }

    buy(amount) {
        if (amount <= 0) {
            throw new Error('Buy amount must be positive');
        }
        if (amount > this.availableCash) {
            throw new Error('Insufficient cash balance');
        }
        this.availableCash -= amount;
        this.investedAmount += amount;
    }

    sell(amount) {
        if (amount <= 0) {
            throw new Error('Sell amount must be positive');
        }
        if (amount > this.investedAmount) {
            throw new Error('Insufficient invested amount');
        }
        this.investedAmount -= amount;
        this.availableCash += amount;
    }

    updateInvestedAmount(newAmount) {
        this.investedAmount = newAmount;
    }

    toJSON() {
        return {
            availableCash: this.availableCash,
            investedAmount: this.investedAmount,
            totalBalance: this.totalBalance
        };
    }

    static fromJSON(data) {
        const portfolio = new Portfolio(0);
        portfolio.availableCash = data.availableCash || 0;
        portfolio.investedAmount = data.investedAmount || 0;
        return portfolio;
    }
}
