class BankAccount {
  constructor() {
    this.balance = 0;
    this.transactions = [];
  }

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      this.transactions.push({ type: "deposit", amount });
    }
    return this.balance;
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      this.transactions.push({ type: "withdraw", amount });
    }
    return this.balance;
  }

  checkBalance() {
    return this.balance;
  }

  listAllDeposits() {
    return this.transactions
      .filter(t => t.type === "deposit")
      .map(t => t.amount);
  }

  listAllWithdrawals() {
    return this.transactions
      .filter(t => t.type === "withdraw")
      .map(t => t.amount);
  }
}

const myAccount = new BankAccount();

myAccount.deposit(200);
myAccount.deposit(150);
myAccount.withdraw(50);
myAccount.deposit(100);
myAccount.withdraw(30);

module.exports = { BankAccount, myAccount };
