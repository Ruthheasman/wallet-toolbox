# BSV Wallet - BRC-100 Compliant CLI Wallet

A standalone command-line wallet application built on the `@bsv/wallet-toolbox` framework. This wallet is fully BRC-100 compliant and provides a simple interface for managing BSV (Bitcoin SV) transactions.

## Features

- ✅ **BRC-100 Compliant** - Implements the standard WalletInterface
- 🔐 **Secure** - SQLite-based local storage with encrypted private keys
- 🌐 **Network Support** - Works on both Mainnet and Testnet
- 💰 **Transaction Management** - Send, receive, and track transactions
- 📊 **UTXO Management** - List and manage unspent outputs
- 🔑 **Key Derivation** - BIP32-like key derivation for enhanced privacy
- 📝 **Transaction History** - View all past transactions
- 🔄 **Background Monitoring** - Automatic transaction validation and proof updates

## Installation

### From Source

```bash
# Navigate to the wallet-toolbox directory
cd wallet-toolbox

# Build the project
npm run build

# Link the CLI wallet (optional)
cd cli-wallet
npm link

# Or run directly with ts-node
npx ts-node cli-wallet/index.ts
```

## Quick Start

### 1. Initialize a New Wallet

```bash
# Initialize a testnet wallet (recommended for testing)
bsv-wallet init

# Initialize a mainnet wallet
bsv-wallet init --chain main

# Initialize with TAAL API key
bsv-wallet init --chain main --taal-api-key your_api_key
```

### 2. Generate a Receiving Address

```bash
bsv-wallet receive
```

### 3. Check Your Balance

```bash
bsv-wallet balance
```

### 4. Send BSV

```bash
# Send 0.001 BSV to an address
bsv-wallet send 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa 0.001

# Send with a description
bsv-wallet send 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa 0.001 --description "Payment for services"
```

### 5. View Transaction History

```bash
# Show last 10 transactions
bsv-wallet history

# Show more transactions
bsv-wallet history --limit 50

# Paginate through history
bsv-wallet history --limit 10 --offset 20
```

## Commands

### `init`

Initialize a new wallet. Creates a new random private key and sets up local storage.

```bash
bsv-wallet init [options]

Options:
  --chain <main|test>      Chain to use (default: test)
  --taal-api-key <key>     TAAL API key for broadcasting
```

### `balance`

Check your wallet balance.

```bash
bsv-wallet balance
```

### `receive`

Generate a new receiving address.

```bash
bsv-wallet receive [options]

Options:
  --basket <name>      Basket to organize the output
  --tags <tag1,tag2>   Tags for the output
```

### `send`

Send BSV to an address.

```bash
bsv-wallet send <address> <amount> [options]

Arguments:
  address              Recipient BSV address
  amount               Amount in BSV (e.g., 0.001)

Options:
  --description <text> Transaction description
  --basket <name>      Basket to use for inputs
```

### `history`

View transaction history.

```bash
bsv-wallet history [options]

Options:
  --limit <number>     Number of transactions to show (default: 10)
  --offset <number>    Offset for pagination (default: 0)
```

### `utxos`

List unspent transaction outputs.

```bash
bsv-wallet utxos [options]

Options:
  --basket <name>      Filter by basket
  --limit <number>     Number of UTXOs to show (default: 100)
```

### `info`

Display wallet information and statistics.

```bash
bsv-wallet info
```

### `export`

Export wallet configuration and backup information.

```bash
bsv-wallet export [options]

Options:
  --show-private-key   Display private key (DANGEROUS!)
```

### `import`

Import a wallet from an existing private key.

```bash
bsv-wallet import <private-key> [options]

Arguments:
  private-key          Private key in hex format

Options:
  --chain <main|test>  Chain to use (default: test)
  --taal-api-key <key> TAAL API key
```

## Configuration

The wallet stores configuration in `~/.bsv-wallet/`:

- `config.json` - Wallet configuration (encrypted)
- `wallet-test.db` - Testnet wallet database (SQLite)
- `wallet-main.db` - Mainnet wallet database (SQLite)

### Config File Structure

```json
{
  "chain": "test",
  "rootKeyHex": "...",
  "identityKey": "...",
  "walletPath": "...",
  "taalApiKey": "..."
}
```

## Security Best Practices

1. **Backup Your Private Key** - Use `bsv-wallet export --show-private-key` and store securely
2. **Protect Config Directory** - The `~/.bsv-wallet/` directory contains sensitive data
3. **Use Testnet First** - Test your transactions on testnet before using mainnet
4. **Verify Addresses** - Always double-check recipient addresses before sending
5. **Small Test Transactions** - Start with small amounts when testing

## Architecture

This wallet is built on the `@bsv/wallet-toolbox` framework and implements:

- **BRC-100 WalletInterface** - Standard wallet interface for BSV applications
- **SQLite Storage** - Local database for transactions, outputs, and certificates
- **Key Derivation** - Deterministic key generation from root private key
- **Background Monitor** - Automatic transaction validation and proof checking
- **Service Integration** - Connection to external BSV services (WhatsOnChain, ARC, etc.)

### Component Overview

```
┌─────────────────────────────────────────────┐
│           CLI Wallet Application            │
├─────────────────────────────────────────────┤
│  Commands: init, balance, send, receive...  │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│         BRC-100 Wallet (Core)               │
├─────────────────────────────────────────────┤
│  • Transaction Creation & Signing           │
│  • Certificate Management                   │
│  • UTXO Management                          │
│  • Key Derivation                           │
└──────────┬────────────────┬─────────────────┘
           │                │
┌──────────▼──────┐  ┌─────▼──────────────────┐
│  SQLite Storage │  │  External Services     │
│  • Transactions │  │  • WhatsOnChain        │
│  • Outputs      │  │  • ARC (TAAL)          │
│  • Certificates │  │  • Chaintracker        │
└─────────────────┘  └────────────────────────┘
```

## Examples

### Complete Workflow

```bash
# 1. Initialize wallet
bsv-wallet init --chain test

# 2. Export and backup private key
bsv-wallet export --show-private-key > wallet-backup.txt

# 3. Generate receiving address
bsv-wallet receive

# 4. (Send testnet BSV to the address from a faucet)

# 5. Check balance
bsv-wallet balance

# 6. View UTXOs
bsv-wallet utxos

# 7. Send BSV
bsv-wallet send 1RecipientAddressHere 0.001 --description "Test payment"

# 8. Check transaction history
bsv-wallet history

# 9. View wallet info
bsv-wallet info
```

### Import Existing Wallet

```bash
# Import from private key
bsv-wallet import 0123456789abcdef... --chain main

# Check imported wallet
bsv-wallet info
bsv-wallet balance
```

## Troubleshooting

### Wallet Not Initialized

```
❌ Wallet not initialized. Run "bsv-wallet init" first.
```

**Solution:** Run `bsv-wallet init` to create a new wallet.

### Permission Denied

```
Error: EACCES: permission denied
```

**Solution:** Check permissions on `~/.bsv-wallet/` directory.

### Balance Shows Zero

**Possible Causes:**
1. No transactions received yet
2. Transactions not yet confirmed
3. Wrong network (mainnet vs testnet)

**Solution:** Use `bsv-wallet info` to verify network and wait for confirmations.

### Transaction Failed

**Solution:**
1. Check balance: `bsv-wallet balance`
2. Verify sufficient funds for transaction + fees
3. Check recipient address is valid
4. View history: `bsv-wallet history`

## Development

### Running from Source

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run CLI wallet
npx ts-node cli-wallet/index.ts help
```

### Testing

```bash
# Run all tests
npm test

# Test specific functionality
bsv-wallet init --chain test
bsv-wallet info
```

## Contributing

This wallet is part of the `@bsv/wallet-toolbox` project. See the main repository for contribution guidelines.

## License

See LICENSE in the main wallet-toolbox repository.

## Resources

- [BRC-100 Specification](https://brc.dev/100)
- [@bsv/sdk Documentation](https://docs.bsvblockchain.org/)
- [BSV Wiki](https://wiki.bitcoinsv.io/)
- [WhatsOnChain](https://whatsonchain.com/) - BSV Block Explorer

## Support

For issues and questions:
- GitHub Issues: https://github.com/bitcoin-sv/wallet-toolbox/issues
- BSV Discord: https://discord.gg/bsv

---

**⚠️ Warning:** This is a wallet application that manages real money. Always test on testnet first and keep your private keys secure!
