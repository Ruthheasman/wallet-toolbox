import { WalletManager } from '../wallet-manager'

export async function infoCommand(): Promise<void> {
  const walletManager = new WalletManager()

  if (!walletManager.isInitialized()) {
    console.log('❌ Wallet not initialized. Run "bsv-wallet init" first.')
    return
  }

  try {
    console.log('Loading wallet...')
    const instance = await walletManager.loadWallet()

    console.log('')
    console.log('ℹ️  Wallet Information:')
    console.log('')
    console.log('General:')
    console.log(`  Chain: ${instance.config.chain === 'main' ? 'Mainnet (BSV)' : 'Testnet (BSV)'}`)
    console.log(`  Identity Key: ${instance.config.identityKey}`)
    console.log(`  Database: ${instance.config.walletPath}`)
    console.log(`  BRC-100 Compliant: Yes`)
    const versionResult = await instance.wallet.getVersion({})
    console.log(`  Wallet Version: ${versionResult.version}`)
    console.log('')

    // Get balance
    try {
      const satoshis = await instance.wallet.balance()
      const bsv = satoshis / 100000000

      console.log('Balance:')
      console.log(`  ${satoshis.toLocaleString()} satoshis`)
      console.log(`  ${bsv.toFixed(8)} BSV`)
      console.log('')
    } catch (error) {
      console.log('Balance:')
      console.log(`  Error fetching balance: ${error instanceof Error ? error.message : 'Unknown error'}`)
      console.log('')
    }

    // Get transaction count
    try {
      const actions = await instance.wallet.listActions({
        labels: [],
        limit: 1,
        includeLabels: false,
        includeInputs: false,
        includeOutputs: false
      })
      console.log('Transactions:')
      console.log(`  Total Actions: ${actions.totalActions || 0}`)
      console.log('')
    } catch (error) {
      console.log('Transactions:')
      console.log(`  Error fetching count: ${error instanceof Error ? error.message : 'Unknown error'}`)
      console.log('')
    }

    // Get UTXO count
    try {
      const outputs = await instance.wallet.listOutputs({
        basket: undefined,
        limit: 1,
        includeEnvelope: false,
        includeCustomInstructions: false
      })
      console.log('UTXOs:')
      console.log(`  Total Outputs: ${outputs.totalOutputs || 0}`)
      console.log('')
    } catch (error) {
      console.log('UTXOs:')
      console.log(`  Error fetching count: ${error instanceof Error ? error.message : 'Unknown error'}`)
      console.log('')
    }

    console.log('Features:')
    console.log('  ✓ BRC-100 WalletInterface')
    console.log('  ✓ SQLite Storage Backend')
    console.log('  ✓ Key Derivation (BIP32-like)')
    console.log('  ✓ Transaction Creation & Signing')
    console.log('  ✓ Background Monitor Tasks')
    console.log('  ✓ External Service Integration')
    console.log('  ✓ Certificate Management')

    await walletManager.destroy()
  } catch (error) {
    console.error('❌ Error fetching wallet info:', error instanceof Error ? error.message : error)
    await walletManager.destroy()
    process.exit(1)
  }
}
