# BSV Wallet CLI - Usage Examples

This document provides detailed examples of using the BSV Wallet CLI application.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Basic Operations](#basic-operations)
3. [Advanced Usage](#advanced-usage)
4. [Testnet Workflow](#testnet-workflow)
5. [Mainnet Workflow](#mainnet-workflow)
6. [Troubleshooting](#troubleshooting)

---

## Getting Started

### Installation and Setup

```bash
# Navigate to the wallet-toolbox directory
cd /path/to/wallet-toolbox

# Build the main project
npm run build

# Navigate to CLI wallet
cd cli-wallet

# Install dependencies (if needed)
npm install

# Build the CLI wallet
npm run build

# Make it executable globally (optional)
npm link
```

### First Run

```bash
# Check if wallet is accessible
bsv-wallet help

# Check version
bsv-wallet version
```

---

## Basic Operations

### 1. Initialize a New Wallet

**Testnet (Recommended for First Use):**

```bash
$ bsv-wallet init

✅ Wallet initialized successfully!

Wallet Details:
  Chain: Testnet
  Identity Key: 02a1b2c3d4e5f6...
  Database: /home/user/.bsv-wallet/wallet-test.db

⚠️  IMPORTANT: Keep your private key safe!
   Run "bsv-wallet export" to view and backup your private key

Next steps:
  - Run "bsv-wallet receive" to get your first receiving address
  - Run "bsv-wallet balance" to check your balance
```

**Mainnet:**

```bash
$ bsv-wallet init --chain main

✅ Wallet initialized successfully!

Wallet Details:
  Chain: Mainnet
  Identity Key: 02f6e5d4c3b2a1...
  Database: /home/user/.bsv-wallet/wallet-main.db
```

**With TAAL API Key:**

```bash
$ bsv-wallet init --chain main --taal-api-key mainnet_your_api_key_here

✅ Wallet initialized successfully!
```

### 2. Export and Backup Wallet

**View Wallet Info (without private key):**

```bash
$ bsv-wallet export

📋 Wallet Export:

Configuration:
  Chain: Testnet
  Identity Key: 02a1b2c3d4e5f6...
  Database Path: /home/user/.bsv-wallet/wallet-test.db
  Config Directory: /home/user/.bsv-wallet

🔐 Private Key: (hidden)
   Use --show-private-key to display

Backup Instructions:
  1. Save your private key in a secure location
  2. Backup the database file for transaction history
  3. Use "bsv-wallet import <private-key>" to restore
```

**Export with Private Key (SECURE THIS!):**

```bash
$ bsv-wallet export --show-private-key > wallet-backup.txt

# Or view directly
$ bsv-wallet export --show-private-key

📋 Wallet Export:

Configuration:
  Chain: Testnet
  Identity Key: 02a1b2c3d4e5f6...
  Database Path: /home/user/.bsv-wallet/wallet-test.db
  Config Directory: /home/user/.bsv-wallet

⚠️  PRIVATE KEY (Keep this safe!):
  a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2

🔐 Security Warning:
   Never share your private key with anyone!
   Store it in a secure location
   Anyone with this key can access your funds
```

### 3. Generate Receiving Address

```bash
$ bsv-wallet receive

Loading wallet...

📥 Receiving Address Generated:

   Address: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
   Locking Script: 76a914...88ac

   Protocol: receive
   Key ID: 1699564234567

💡 Send BSV to this address to receive funds
```

**With Basket Organization:**

```bash
$ bsv-wallet receive --basket savings

📥 Receiving Address Generated:

   Address: 1B2cD3eF4gH5iJ6kL7mN8oP9qR0sT1uV2w
   Locking Script: 76a914...88ac

   Protocol: receive
   Key ID: 1699564234568
   Basket: savings
```

**With Tags:**

```bash
$ bsv-wallet receive --basket income --tags "salary,november"

📥 Receiving Address Generated:

   Address: 1C3dE4fG5hI6jK7lM8nO9pQ0rS1tU2vW3x
   Locking Script: 76a914...88ac

   Protocol: receive
   Key ID: 1699564234569
   Basket: income
   Tags: salary,november
```

### 4. Check Balance

```bash
$ bsv-wallet balance

Loading wallet...
Fetching balance...

💰 Wallet Balance:
   1,250,000 satoshis
   0.01250000 BSV

   Chain: Testnet
   Identity: 02a1b2c3d4e5f6...
```

### 5. View Wallet Information

```bash
$ bsv-wallet info

Loading wallet...

ℹ️  Wallet Information:

General:
  Chain: Testnet (BSV)
  Identity Key: 02a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0
  Database: /home/user/.bsv-wallet/wallet-test.db
  BRC-100 Compliant: Yes
  Wallet Version: wallet-brc100-1.0.0

Balance:
  1,250,000 satoshis
  0.01250000 BSV

Transactions:
  Total Actions: 5

UTXOs:
  Total Outputs: 3

Features:
  ✓ BRC-100 WalletInterface
  ✓ SQLite Storage Backend
  ✓ Key Derivation (BIP32-like)
  ✓ Transaction Creation & Signing
  ✓ Background Monitor Tasks
  ✓ External Service Integration
  ✓ Certificate Management
```

### 6. List UTXOs

```bash
$ bsv-wallet utxos

Loading wallet...
Fetching UTXOs...

💎 Unspent Transaction Outputs (UTXOs):

   abc123def456...789.0
   ├─ Value: 500000 satoshis (0.00500000 BSV)
   ├─ Basket: default
   ├─ Type: P2PKH
   └─ Spendable: Yes

   def456ghi789...abc.1
   ├─ Value: 750000 satoshis (0.00750000 BSV)
   ├─ Basket: savings
   ├─ Tags: income, salary
   ├─ Type: P2PKH
   └─ Spendable: Yes

   Total: 1250000 satoshis (0.01250000 BSV)
   Count: 2 UTXOs
```

**Filter by Basket:**

```bash
$ bsv-wallet utxos --basket savings

💎 Unspent Transaction Outputs (UTXOs):

   def456ghi789...abc.1
   ├─ Value: 750000 satoshis (0.00750000 BSV)
   ├─ Basket: savings
   ├─ Tags: income, salary
   ├─ Type: P2PKH
   └─ Spendable: Yes

   Total: 750000 satoshis (0.00750000 BSV)
   Count: 1 UTXOs
```

### 7. Send BSV

**Simple Send:**

```bash
$ bsv-wallet send 1RecipientAddressHere 0.001

Loading wallet...

📤 Sending Transaction:
   To: 1RecipientAddressHere
   Amount: 0.001 BSV (100000 satoshis)

Creating transaction...
✅ Transaction created successfully!
   TXID: abc123def456ghi789...
   Status: pending

💡 Transaction will be broadcast to the network
   Use "bsv-wallet history" to track transaction status
```

**Send with Description:**

```bash
$ bsv-wallet send 1RecipientAddressHere 0.001 --description "Payment for services"

Loading wallet...

📤 Sending Transaction:
   To: 1RecipientAddressHere
   Amount: 0.001 BSV (100000 satoshis)
   Description: Payment for services

Creating transaction...
✅ Transaction created successfully!
   TXID: def456ghi789abc123...
```

**Send from Specific Basket:**

```bash
$ bsv-wallet send 1RecipientAddressHere 0.002 --basket savings --description "Withdrawal"

📤 Sending Transaction:
   To: 1RecipientAddressHere
   Amount: 0.002 BSV (200000 satoshis)
   Description: Withdrawal

Creating transaction...
✅ Transaction created successfully!
```

### 8. View Transaction History

**Last 10 Transactions:**

```bash
$ bsv-wallet history

Loading wallet...
Fetching transaction history...

📜 Transaction History (5 total):

   abc123def456ghi789abc123def456ghi789abc123def456ghi789abc123def456
   ├─ Date: 2024-11-04 10:30:45
   ├─ Description: Payment for services
   ├─ Status: completed
   └─ Satoshis: -100000

   def456ghi789abc123def456ghi789abc123def456ghi789abc123def456ghi789
   ├─ Date: 2024-11-04 09:15:22
   ├─ Description: Received payment
   ├─ Status: completed
   └─ Satoshis: 500000

   Showing 2 of 5 transactions
```

**Show More Transactions:**

```bash
$ bsv-wallet history --limit 50

📜 Transaction History (5 total):
   [Shows up to 50 transactions]
```

**Pagination:**

```bash
$ bsv-wallet history --limit 10 --offset 10

📜 Transaction History (25 total):
   [Shows transactions 11-20]
```

---

## Advanced Usage

### Import Existing Wallet

```bash
# Import from private key
$ bsv-wallet import a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2

✅ Wallet imported successfully!

Wallet Details:
  Chain: Testnet
  Identity Key: 02a1b2c3d4e5f6...
  Database: /home/user/.bsv-wallet/wallet-test.db

Next steps:
  - Run "bsv-wallet balance" to check your balance
  - Run "bsv-wallet history" to view transaction history
```

**Import Mainnet Wallet:**

```bash
$ bsv-wallet import a1b2c3...f0a1b2 --chain main --taal-api-key mainnet_your_key

✅ Wallet imported successfully!

Wallet Details:
  Chain: Mainnet
  Identity Key: 02f6e5d4c3b2a1...
```

### Organizing with Baskets

```bash
# Receive to different baskets
$ bsv-wallet receive --basket "business-income"
$ bsv-wallet receive --basket "personal-savings"
$ bsv-wallet receive --basket "investment"

# View UTXOs by basket
$ bsv-wallet utxos --basket "business-income"

# Send from specific basket
$ bsv-wallet send 1Address... 0.05 --basket "business-income" --description "Supplier payment"
```

---

## Testnet Workflow

Complete workflow for testing on BSV testnet:

```bash
# 1. Initialize testnet wallet
$ bsv-wallet init --chain test

# 2. Backup your wallet
$ bsv-wallet export --show-private-key > testnet-backup.txt

# 3. Generate receiving address
$ bsv-wallet receive

# Output: Address: 1TestnetAddressHere...

# 4. Get testnet BSV from a faucet
# Visit: https://faucet.bsvblockchain.org/ or similar

# 5. Check balance (wait for confirmation)
$ bsv-wallet balance

# 6. View UTXOs
$ bsv-wallet utxos

# 7. Send a test transaction
$ bsv-wallet send 1AnotherTestnetAddress 0.0001 --description "Test transaction"

# 8. View transaction history
$ bsv-wallet history

# 9. Check wallet info
$ bsv-wallet info
```

---

## Mainnet Workflow

**⚠️ IMPORTANT: Only use mainnet when you're comfortable with the wallet!**

```bash
# 1. Initialize mainnet wallet with TAAL API key
$ bsv-wallet init --chain main --taal-api-key mainnet_your_key_here

# 2. IMMEDIATELY backup your wallet
$ bsv-wallet export --show-private-key > mainnet-backup-SECURE.txt
$ chmod 600 mainnet-backup-SECURE.txt

# 3. Generate receiving address
$ bsv-wallet receive --basket "main-wallet"

# 4. Send BSV to the address from an exchange or another wallet

# 5. Wait for confirmation, then check balance
$ bsv-wallet balance

# 6. Make a small test transaction first
$ bsv-wallet send 1RecipientAddress 0.0001 --description "Test send"

# 7. Verify the transaction completed
$ bsv-wallet history

# 8. Continue with normal operations
$ bsv-wallet info
```

---

## Troubleshooting

### Wallet Already Initialized

```bash
$ bsv-wallet init

❌ Wallet already initialized!
   Config location: /home/user/.bsv-wallet
```

**Solution:** Use `bsv-wallet export` to view current wallet, or delete `~/.bsv-wallet/` to start fresh.

### Balance Shows Zero

```bash
$ bsv-wallet balance

💰 Wallet Balance:
   0 satoshis
   0.00000000 BSV
```

**Solutions:**
1. Generate address: `bsv-wallet receive`
2. Send BSV to the address
3. Wait for network confirmation (usually < 10 seconds on BSV)
4. Check again: `bsv-wallet balance`

### Transaction Fails

```bash
❌ Error sending transaction: Insufficient funds
```

**Solutions:**
1. Check balance: `bsv-wallet balance`
2. Check UTXOs: `bsv-wallet utxos`
3. Ensure amount + fees are available
4. Wait for pending transactions to confirm

### Cannot Find Wallet

```bash
❌ Wallet not initialized. Run "bsv-wallet init" first.
```

**Solution:** Run `bsv-wallet init` to create new wallet or `bsv-wallet import` to restore existing wallet.

---

## Tips and Best Practices

### Security

1. **Always backup your private key** after initialization
2. **Store backups securely** - encrypted, offline storage
3. **Test on testnet first** before using mainnet
4. **Verify addresses** before sending transactions
5. **Use small test amounts** when trying new features

### Performance

1. **Use baskets** to organize outputs for better UTXO management
2. **Monitor history** to track transaction status
3. **Check UTXOs regularly** to understand available funds
4. **Use descriptive transaction messages** for record-keeping

### Workflow

1. **Initialize wallet** → **Backup** → **Receive** → **Send** → **Monitor**
2. Always run `bsv-wallet info` to understand current state
3. Use `--help` on any command for detailed usage

---

## Common Scenarios

### Receiving Payments Regularly

```bash
# Create dedicated basket
$ bsv-wallet receive --basket "customer-payments" --tags "invoice-001"
$ bsv-wallet receive --basket "customer-payments" --tags "invoice-002"

# Monitor payments
$ bsv-wallet utxos --basket "customer-payments"
$ bsv-wallet balance
```

### Sending Batch Payments

```bash
# Send multiple payments
$ bsv-wallet send 1Recipient1... 0.01 --description "Payment 1"
$ bsv-wallet send 1Recipient2... 0.02 --description "Payment 2"
$ bsv-wallet send 1Recipient3... 0.015 --description "Payment 3"

# Verify all sent
$ bsv-wallet history --limit 5
```

### Migrating to New Wallet

```bash
# Export old wallet private key
$ bsv-wallet export --show-private-key

# On new machine/location
$ bsv-wallet import <old-private-key> --chain main

# Verify
$ bsv-wallet balance
$ bsv-wallet history
```

---

## Additional Resources

- **BRC-100 Specification:** https://brc.dev/100
- **BSV Documentation:** https://docs.bsvblockchain.org/
- **Block Explorer:** https://whatsonchain.com/
- **Testnet Faucet:** https://faucet.bsvblockchain.org/

For more help: `bsv-wallet help`
