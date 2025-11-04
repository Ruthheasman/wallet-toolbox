import { WalletManager } from '../wallet-manager'
import { P2PKH, PublicKey } from '@bsv/sdk'

export interface ReceiveOptions {
  basket?: string
  tags?: string
}

export async function receiveCommand(options: ReceiveOptions): Promise<void> {
  const walletManager = new WalletManager()

  if (!walletManager.isInitialized()) {
    console.log('❌ Wallet not initialized. Run "bsv-wallet init" first.')
    return
  }

  try {
    console.log('Loading wallet...')
    const instance = await walletManager.loadWallet()

    // Generate a new receiving address using getPublicKey
    const protocol = 'receive'
    const keyID = `${Date.now()}`

    const derivedKey = await instance.wallet.getPublicKey({
      protocolID: [2, protocol],
      keyID,
      counterparty: 'self',
      forSelf: true
    })

    const p2pkh = new P2PKH()
    const pubKey = PublicKey.fromString(derivedKey.publicKey)
    const address = pubKey.toAddress()
    const lockingScript = p2pkh.lock(address)

    console.log('')
    console.log('📥 Receiving Address Generated:')
    console.log('')
    console.log(`   Address: ${address}`)
    console.log(`   Locking Script: ${lockingScript.toHex()}`)
    console.log('')
    console.log(`   Protocol: ${protocol}`)
    console.log(`   Key ID: ${keyID}`)
    if (options.basket) {
      console.log(`   Basket: ${options.basket}`)
    }
    if (options.tags) {
      console.log(`   Tags: ${options.tags}`)
    }
    console.log('')
    console.log('💡 Send BSV to this address to receive funds')

    await walletManager.destroy()
  } catch (error) {
    console.error('❌ Error generating receiving address:', error instanceof Error ? error.message : error)
    await walletManager.destroy()
    process.exit(1)
  }
}
