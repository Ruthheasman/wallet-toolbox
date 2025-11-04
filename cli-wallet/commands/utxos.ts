import { WalletManager } from '../wallet-manager'

export interface UtxosOptions {
  basket?: string
  limit?: number
}

export async function utxosCommand(options: UtxosOptions): Promise<void> {
  const walletManager = new WalletManager()

  if (!walletManager.isInitialized()) {
    console.log('❌ Wallet not initialized. Run "bsv-wallet init" first.')
    return
  }

  try {
    console.log('Loading wallet...')
    const instance = await walletManager.loadWallet()

    console.log('Fetching UTXOs...')

    const outputs = await instance.wallet.listOutputs({
      basket: options.basket === undefined ? undefined : options.basket,
      limit: options.limit || 100,
      includeEnvelope: false,
      includeCustomInstructions: false
    })

    console.log('')
    console.log(`💎 Unspent Transaction Outputs (UTXOs):`)
    console.log('')

    if (!outputs.outputs || outputs.outputs.length === 0) {
      console.log('   No UTXOs found')
      console.log('')
      console.log('💡 Receive some BSV first with "bsv-wallet receive"')
    } else {
      let totalSatoshis = 0

      for (const output of outputs.outputs) {
        const satoshis = output.satoshis || 0
        totalSatoshis += satoshis
        const bsv = satoshis / 100000000

        console.log(`   ${output.outpoint}`)
        console.log(`   ├─ Value: ${satoshis} satoshis (${bsv.toFixed(8)} BSV)`)
        console.log(`   ├─ Basket: ${(output as any).basket || 'default'}`)
        if (output.tags && output.tags.length > 0) {
          console.log(`   ├─ Tags: ${output.tags.join(', ')}`)
        }
        console.log(`   ├─ Type: ${(output as any).type || 'P2PKH'}`)
        console.log(`   └─ Spendable: ${output.spendable ? 'Yes' : 'No'}`)
        console.log('')
      }

      const totalBsv = totalSatoshis / 100000000
      console.log(`   Total: ${totalSatoshis} satoshis (${totalBsv.toFixed(8)} BSV)`)
      console.log(`   Count: ${outputs.outputs.length} UTXOs`)

      if (outputs.totalOutputs && outputs.totalOutputs > outputs.outputs.length) {
        console.log(`   (Showing ${outputs.outputs.length} of ${outputs.totalOutputs} total)`)
      }
    }

    await walletManager.destroy()
  } catch (error) {
    console.error('❌ Error fetching UTXOs:', error instanceof Error ? error.message : error)
    await walletManager.destroy()
    process.exit(1)
  }
}
