#!/usr/bin/env node

import { initCommand } from './commands/init'
import { balanceCommand } from './commands/balance'
import { receiveCommand } from './commands/receive'
import { sendCommand } from './commands/send'
import { historyCommand } from './commands/history'
import { exportCommand } from './commands/export'
import { importCommand } from './commands/import'
import { utxosCommand } from './commands/utxos'
import { infoCommand } from './commands/info'

const VERSION = '1.0.0'

function printHelp(): void {
  console.log(`
BSV Wallet - BRC-100 Compliant Bitcoin SV Wallet
Version: ${VERSION}

Usage: bsv-wallet <command> [options]

Commands:

  init [options]                Initialize a new wallet
    --chain <main|test>         Chain to use (default: test)
    --taal-api-key <key>        TAAL API key for transaction broadcasting

  balance                       Check wallet balance

  receive [options]             Generate a receiving address
    --basket <name>             Basket to organize the output
    --tags <tag1,tag2>          Tags for the output

  send <address> <amount>       Send BSV to an address
    --description <text>        Transaction description
    --basket <name>             Basket to use for inputs

  history [options]             View transaction history
    --limit <number>            Number of transactions to show (default: 10)
    --offset <number>           Offset for pagination (default: 0)

  utxos [options]               List unspent transaction outputs
    --basket <name>             Filter by basket
    --limit <number>            Number of UTXOs to show (default: 100)

  info                          Display wallet information

  export [options]              Export wallet configuration
    --show-private-key          Show private key in export

  import <private-key>          Import wallet from private key
    --chain <main|test>         Chain to use (default: test)
    --taal-api-key <key>        TAAL API key

  version                       Show version information
  help                          Show this help message

Examples:

  # Initialize a new testnet wallet
  bsv-wallet init

  # Initialize a mainnet wallet
  bsv-wallet init --chain main

  # Check balance
  bsv-wallet balance

  # Generate receiving address
  bsv-wallet receive

  # Send 0.001 BSV
  bsv-wallet send 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa 0.001

  # View transaction history
  bsv-wallet history --limit 20

  # Export wallet (with private key)
  bsv-wallet export --show-private-key

  # Import wallet
  bsv-wallet import <your-private-key-hex>

For more information, visit: https://github.com/bitcoin-sv/wallet-toolbox
`)
}

function printVersion(): void {
  console.log(`BSV Wallet v${VERSION}`)
  console.log('BRC-100 Compliant Bitcoin SV Wallet')
  console.log('Built on @bsv/wallet-toolbox')
}

function parseArgs(args: string[]): { command: string; options: any } {
  const command = args[0] || 'help'
  const options: any = {}
  const positional: string[] = []

  for (let i = 1; i < args.length; i++) {
    const arg = args[i]

    if (arg.startsWith('--')) {
      const key = arg.substring(2)
      const nextArg = args[i + 1]

      if (nextArg && !nextArg.startsWith('--')) {
        // Parse different option formats
        if (key === 'chain') {
          options.chain = nextArg as 'main' | 'test'
        } else if (key === 'taal-api-key') {
          options.taalApiKey = nextArg
        } else if (key === 'show-private-key') {
          options.showPrivateKey = true
          i-- // Don't skip next arg
        } else if (key === 'basket') {
          options.basket = nextArg
        } else if (key === 'tags') {
          options.tags = nextArg
        } else if (key === 'description') {
          options.description = nextArg
        } else if (key === 'limit') {
          options.limit = parseInt(nextArg, 10)
        } else if (key === 'offset') {
          options.offset = parseInt(nextArg, 10)
        } else {
          options[key] = nextArg
        }
        i++
      } else if (key === 'show-private-key') {
        options.showPrivateKey = true
      }
    } else {
      positional.push(arg)
    }
  }

  // Add positional arguments to options for relevant commands
  if (command === 'send' && positional.length >= 2) {
    options.address = positional[0]
    options.amount = parseFloat(positional[1])
  } else if (command === 'import' && positional.length >= 1) {
    options.privateKey = positional[0]
  }

  return { command, options }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2)
  const { command, options } = parseArgs(args)

  try {
    switch (command) {
      case 'init':
        await initCommand(options)
        break

      case 'balance':
        await balanceCommand()
        break

      case 'receive':
        await receiveCommand(options)
        break

      case 'send':
        if (!options.address || !options.amount) {
          console.log('❌ Error: Missing required arguments')
          console.log('Usage: bsv-wallet send <address> <amount>')
          process.exit(1)
        }
        await sendCommand(options)
        break

      case 'history':
        await historyCommand(options)
        break

      case 'utxos':
        await utxosCommand(options)
        break

      case 'info':
        await infoCommand()
        break

      case 'export':
        await exportCommand(options)
        break

      case 'import':
        if (!options.privateKey) {
          console.log('❌ Error: Missing private key')
          console.log('Usage: bsv-wallet import <private-key>')
          process.exit(1)
        }
        await importCommand(options)
        break

      case 'version':
        printVersion()
        break

      case 'help':
      default:
        printHelp()
        break
    }
  } catch (error) {
    console.error('❌ Fatal error:', error instanceof Error ? error.message : error)
    if (error instanceof Error && error.stack) {
      console.error('\nStack trace:')
      console.error(error.stack)
    }
    process.exit(1)
  }
}

// Run main function
main().catch((error) => {
  console.error('❌ Unhandled error:', error)
  process.exit(1)
})
