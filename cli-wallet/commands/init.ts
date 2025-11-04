import { ConfigManager } from '../config'

export interface InitOptions {
  chain?: 'main' | 'test'
  taalApiKey?: string
}

export async function initCommand(options: InitOptions): Promise<void> {
  const configManager = new ConfigManager()

  if (configManager.configExists()) {
    console.log('❌ Wallet already initialized!')
    console.log(`   Config location: ${configManager.getConfigDir()}`)
    console.log('   Use "bsv-wallet export" to view your wallet details')
    console.log('   To create a new wallet, delete the existing config first')
    return
  }

  const chain = options.chain || 'test'
  const config = configManager.createConfig(chain, options.taalApiKey)

  console.log('✅ Wallet initialized successfully!')
  console.log('')
  console.log('Wallet Details:')
  console.log(`  Chain: ${config.chain === 'main' ? 'Mainnet' : 'Testnet'}`)
  console.log(`  Identity Key: ${config.identityKey}`)
  console.log(`  Database: ${config.walletPath}`)
  console.log('')
  console.log('⚠️  IMPORTANT: Keep your private key safe!')
  console.log('   Run "bsv-wallet export" to view and backup your private key')
  console.log('')
  console.log('Next steps:')
  console.log('  - Run "bsv-wallet receive" to get your first receiving address')
  console.log('  - Run "bsv-wallet balance" to check your balance')
}
