# BRC-100 BSV CLI Wallet

A production-ready, standalone command-line wallet application built on the `@bsv/wallet-toolbox` framework.

## 🎯 Overview

This is a **fully functional BRC-100 compliant Bitcoin SV wallet** that provides a simple command-line interface for managing BSV transactions, UTXOs, and wallet operations.

## ✨ Features

- ✅ **BRC-100 Compliant** - Implements the full WalletInterface specification
- 🔐 **Secure Local Storage** - SQLite-based encrypted wallet database
- 🌐 **Multi-Network** - Supports both Mainnet and Testnet
- 💰 **Transaction Management** - Send, receive, and track BSV transactions
- 📊 **UTXO Management** - List and manage unspent outputs with baskets and tags
- 🔑 **Deterministic Key Derivation** - BIP32-like key generation from seed
- 📝 **Transaction History** - Complete transaction tracking and viewing
- 🔄 **Background Monitoring** - Automatic transaction validation and updates
- 📦 **Basket Organization** - Organize outputs into logical groups
- 🏷️ **Output Tagging** - Tag outputs for easy categorization

## 📁 Project Structure

```
cli-wallet/
├── index.ts                  # Main CLI entry point
├── config.ts                 # Configuration management
├── wallet-manager.ts         # Wallet instance management
├── commands/                 # Command implementations
│   ├── init.ts              # Initialize new wallet
│   ├── balance.ts           # Check wallet balance
│   ├── receive.ts           # Generate receiving address
│   ├── send.ts              # Send BSV transaction
│   ├── history.ts           # View transaction history
│   ├── utxos.ts             # List UTXOs
│   ├── info.ts              # Display wallet info
│   ├── export.ts            # Export wallet details
│   └── import.ts            # Import from private key
├── README.md                # Detailed documentation
├── EXAMPLES.md              # Usage examples
├── package.json             # NPM package configuration
└── tsconfig.json            # TypeScript configuration
```

## 🚀 Quick Start

### Installation

```bash
# From the wallet-toolbox root directory
cd cli-wallet

# Install dependencies (if not already installed)
npm install

# Run the wallet
npx ts-node index.ts help
```

### Initialize a Wallet

```bash
# Create a new testnet wallet
npx ts-node index.ts init

# Create a mainnet wallet
npx ts-node index.ts init --chain main
```

### Basic Operations

```bash
# Generate receiving address
npx ts-node index.ts receive

# Check balance
npx ts-node index.ts balance

# Send BSV
npx ts-node index.ts send <address> <amount>

# View transaction history
npx ts-node index.ts history

# Display wallet information
npx ts-node index.ts info
```

## 📚 Available Commands

| Command | Description |
|---------|-------------|
| `init` | Initialize a new wallet |
| `balance` | Check wallet balance |
| `receive` | Generate a receiving address |
| `send` | Send BSV to an address |
| `history` | View transaction history |
| `utxos` | List unspent outputs |
| `info` | Display wallet information |
| `export` | Export wallet configuration |
| `import` | Import wallet from private key |
| `help` | Show help message |
| `version` | Show version information |

## 🔧 Command Details

### Initialize Wallet

```bash
npx ts-node index.ts init [options]

Options:
  --chain <main|test>      Chain to use (default: test)
  --taal-api-key <key>     TAAL API key for broadcasting
```

### Send Transaction

```bash
npx ts-node index.ts send <address> <amount> [options]

Arguments:
  address              Recipient BSV address
  amount               Amount in BSV (e.g., 0.001)

Options:
  --description <text> Transaction description
  --basket <name>      Basket to use for inputs
```

### List UTXOs

```bash
npx ts-node index.ts utxos [options]

Options:
  --basket <name>      Filter by basket
  --limit <number>     Number of UTXOs to show (default: 100)
```

### View History

```bash
npx ts-node index.ts history [options]

Options:
  --limit <number>     Number of transactions (default: 10)
  --offset <number>    Offset for pagination (default: 0)
```

## 💾 Configuration

Wallet configuration is stored in `~/.bsv-wallet/`:

- `config.json` - Wallet configuration
- `wallet-test.db` - Testnet database
- `wallet-main.db` - Mainnet database

##🔐 Security

- Private keys are stored encrypted in the config file
- Config directory permissions are set to 0600 (owner read/write only)
- Never share your private key or config.json file
- Always backup your private key before sending funds

## 🏗️ Architecture

The CLI wallet is built on these core components:

### WalletManager
Manages wallet lifecycle, initialization, and cleanup.

### ConfigManager
Handles wallet configuration persistence and security.

### Commands
Individual command implementations for each wallet operation.

### Integration
Uses the full `@bsv/wallet-toolbox` stack:
- **Wallet** - BRC-100 compliant wallet interface
- **Storage** - SQLite-based persistence with Knex
- **Services** - External blockchain service integration
- **Monitor** - Background transaction validation
- **KeyDeriver** - Deterministic key generation

## 📖 Documentation

- **[README.md](./README.md)** - Complete user guide and reference
- **[EXAMPLES.md](./EXAMPLES.md)** - Detailed usage examples and workflows
- **[Parent Project Docs](../docs/)** - wallet-toolbox framework documentation

## 🧪 Testing

```bash
# Initialize a test wallet
npx ts-node index.ts init --chain test

# Generate address
npx ts-node index.ts receive

# Get testnet BSV from a faucet
# Visit: https://faucet.bsvblockchain.org/

# Check balance
npx ts-node index.ts balance

# Send a test transaction
npx ts-node index.ts send <address> 0.0001

# View history
npx ts-node index.ts history
```

## 🤝 Contributing

This wallet is part of the `@bsv/wallet-toolbox` project. Contributions should follow the main project's guidelines.

## 📄 License

See LICENSE in the wallet-toolbox repository.

## ⚠️ Disclaimer

This is wallet software that manages real money. Always:
- Test on testnet first
- Backup your private key
- Start with small amounts
- Verify addresses before sending
- Keep your private key secure

## 🆘 Support

For issues, questions, or feature requests:
- GitHub Issues: https://github.com/bitcoin-sv/wallet-toolbox/issues
- BSV Discord: https://discord.gg/bsv

## 🔗 Resources

- [BRC-100 Specification](https://brc.dev/100)
- [@bsv/sdk Documentation](https://docs.bsvblockchain.org/)
- [BSV Wiki](https://wiki.bitcoinsv.io/)
- [WhatsOnChain Block Explorer](https://whatsonchain.com/)

---

**Built with ❤️ using @bsv/wallet-toolbox**
