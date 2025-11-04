import { ConfigManager } from '../config'

export interface ImportOptions {
  privateKey: string
  chain?: 'main' | 'test'
  taalApiKey?: string
}

export async function importCommand(options: ImportOptions): Promise<void> {
  const configManager = new ConfigManager()

  if (configManager.configExists()) {
    console.log('❌ Wallet already exists!')
    console.log(`   Config location: ${configManager.getConfigDir()}`)
    console.log('   Delete the existing wallet configuration first')
    return
  }

  try {
    const chain = options.chain || 'test'
    const config = configManager.importConfig(options.privateKey, chain, options.taalApiKey)

    console.log('✅ Wallet imported successfully!')
    console.log('')
    console.log('Wallet Details:')
    console.log(`  Chain: ${config.chain === 'main' ? 'Mainnet' : 'Testnet'}`)
    console.log(`  Identity Key: ${config.identityKey}`)
    console.log(`  Database: ${config.walletPath}`)
    console.log('')
    console.log('Next steps:')
    console.log('  - Run "bsv-wallet balance" to check your balance')
    console.log('  - Run "bsv-wallet history" to view transaction history')
  } catch (error) {
    console.error('❌ Error importing wallet:', error instanceof Error ? error.message : error)
    process.exit(1)
  }
}
