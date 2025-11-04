import { WalletManager } from '../wallet-manager'
import { Setup } from '../../src/index.all'

export interface SendOptions {
  address: string
  amount: number
  basket?: string
  description?: string
}

export async function sendCommand(options: SendOptions): Promise<void> {
  const walletManager = new WalletManager()

  if (!walletManager.isInitialized()) {
    console.log('❌ Wallet not initialized. Run "bsv-wallet init" first.')
    return
  }

  try {
    console.log('Loading wallet...')
    const instance = await walletManager.loadWallet()

    const satoshis = Math.floor(options.amount * 100000000)

    console.log('')
    console.log('📤 Sending Transaction:')
    console.log(`   To: ${options.address}`)
    console.log(`   Amount: ${options.amount} BSV (${satoshis} satoshis)`)
    if (options.description) {
      console.log(`   Description: ${options.description}`)
    }
    console.log('')
    console.log('Creating transaction...')

    // Create P2PKH outputs
    const result = await Setup.createP2PKHOutputsAction(
      instance.wallet,
      [
        {
          address: options.address,
          satoshis: satoshis,
          outputDescription: options.description || 'Payment',
          basket: options.basket
        }
      ],
      {
        signAndProcess: true,
        acceptDelayedBroadcast: true
      }
    )

    if (result.cr.txid) {
      console.log('✅ Transaction created successfully!')
      console.log(`   TXID: ${result.cr.txid}`)
      console.log(`   Status: pending`)

      if (result.outpoints) {
        console.log(`   Outpoints: ${result.outpoints.join(', ')}`)
      }

      console.log('')
      console.log('💡 Transaction will be broadcast to the network')
      console.log('   Use "bsv-wallet history" to track transaction status')
    } else {
      console.log('⚠️  Transaction created but not yet broadcast')
      console.log(`   Status: unknown`)
    }

    await walletManager.destroy()
  } catch (error) {
    console.error('❌ Error sending transaction:', error instanceof Error ? error.message : error)
    await walletManager.destroy()
    process.exit(1)
  }
}
