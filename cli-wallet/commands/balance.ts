import { WalletManager } from '../wallet-manager'

export async function balanceCommand(): Promise<void> {
  const walletManager = new WalletManager()

  if (!walletManager.isInitialized()) {
    console.log('❌ Wallet not initialized. Run "bsv-wallet init" first.')
    return
  }

  try {
    console.log('Loading wallet...')
    const instance = await walletManager.loadWallet()

    console.log('Fetching balance...')
    const satoshis = await instance.wallet.balance()
    const bsv = satoshis / 100000000

    console.log('')
    console.log('💰 Wallet Balance:')
    console.log(`   ${satoshis.toLocaleString()} satoshis`)
    console.log(`   ${bsv.toFixed(8)} BSV`)
    console.log('')
    console.log(`   Chain: ${instance.config.chain === 'main' ? 'Mainnet' : 'Testnet'}`)
    console.log(`   Identity: ${instance.config.identityKey.substring(0, 20)}...`)

    await walletManager.destroy()
  } catch (error) {
    console.error('❌ Error fetching balance:', error instanceof Error ? error.message : error)
    await walletManager.destroy()
    process.exit(1)
  }
}
