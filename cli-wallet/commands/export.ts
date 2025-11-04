import { ConfigManager } from '../config'

export interface ExportOptions {
  showPrivateKey?: boolean
}

export async function exportCommand(options: ExportOptions): Promise<void> {
  const configManager = new ConfigManager()

  if (!configManager.configExists()) {
    console.log('❌ Wallet not initialized. Run "bsv-wallet init" first.')
    return
  }

  try {
    const config = configManager.loadConfig()

    console.log('')
    console.log('📋 Wallet Export:')
    console.log('')
    console.log('Configuration:')
    console.log(`  Chain: ${config.chain === 'main' ? 'Mainnet' : 'Testnet'}`)
    console.log(`  Identity Key: ${config.identityKey}`)
    console.log(`  Database Path: ${config.walletPath}`)
    console.log(`  Config Directory: ${configManager.getConfigDir()}`)
    console.log('')

    if (options.showPrivateKey) {
      console.log('⚠️  PRIVATE KEY (Keep this safe!):')
      console.log(`  ${config.rootKeyHex}`)
      console.log('')
      console.log('🔐 Security Warning:')
      console.log('   Never share your private key with anyone!')
      console.log('   Store it in a secure location')
      console.log('   Anyone with this key can access your funds')
    } else {
      console.log('🔐 Private Key: (hidden)')
      console.log('   Use --show-private-key to display')
    }
    console.log('')
    console.log('Backup Instructions:')
    console.log('  1. Save your private key in a secure location')
    console.log('  2. Backup the database file for transaction history')
    console.log('  3. Use "bsv-wallet import <private-key>" to restore')
  } catch (error) {
    console.error('❌ Error exporting wallet:', error instanceof Error ? error.message : error)
    process.exit(1)
  }
}
