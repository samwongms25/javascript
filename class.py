class BankAccount:
    def __init__(self, owner: str, balance: float = 0.0):      
        self.owner = owner
        self.balance = balance
        
    def deposit(self, amount: float):
        if amount > 0:
            self.balance += amount
            print(f"Deposited ${amount:.2f}. New balance: ${self.balance:.2f}")
        else:
            print("Deposit amount must be positive.")

    def withdraw(self, amount: float):
        if 0 < amount <= self.balance:
            self.balance -= amount
            print(f"Withdrew ${amount:.2f}. New balance: ${self.balance:.2f}")
        else:
            print("Insufficient funds or invalid amount.")

    def interest(self, rate: float):
        if self.balance > 0:
            int_amount = self.balance * (rate / 100)
            self.balance += int_amount
            print(f"New balance plus interest: ${self.balance:.2f}")
        else:
            print("No interest as balance is zero.")

    def get_summary(self):
        return f"{self.owner}'s balance: ${self.balance:.2f}."


# Create two separate instances (objects) from the class
alice_account = BankAccount("Alice", 100.0)
bob_account = BankAccount("Bob", 45.0)

alice_account.deposit(50.0)
alice_account.withdraw(30.0)
alice_account.interest(5.0)
bob_account.deposit(455.0)
bob_account.withdraw(100.0)
bob_account.interest(3.0)
print(alice_account.get_summary())
print(bob_account.get_summary())
