import { WalletManager } from '../wallet-manager'

export interface HistoryOptions {
  limit?: number
  offset?: number
}

export async function historyCommand(options: HistoryOptions): Promise<void> {
  const walletManager = new WalletManager()

  if (!walletManager.isInitialized()) {
    console.log('❌ Wallet not initialized. Run "bsv-wallet init" first.')
    return
  }

  try {
    console.log('Loading wallet...')
    const instance = await walletManager.loadWallet()

    console.log('Fetching transaction history...')

    const actions = await instance.wallet.listActions({
      labels: [],
      limit: options.limit || 10,
      offset: options.offset || 0,
      includeLabels: false,
      includeInputs: false,
      includeOutputs: false
    })

    console.log('')
    console.log(`📜 Transaction History (${actions.totalActions || 0} total):`)
    console.log('')

    if (!actions.actions || actions.actions.length === 0) {
      console.log('   No transactions found')
      console.log('')
      console.log('💡 Create your first transaction with "bsv-wallet send"')
    } else {
      for (const action of actions.actions) {
        const date = (action as any).created_at
          ? new Date((action as any).created_at).toLocaleString()
          : 'Unknown'

        console.log(`   ${action.txid || 'Pending'}`)
        console.log(`   ├─ Date: ${date}`)
        console.log(`   ├─ Description: ${action.description || 'N/A'}`)
        console.log(`   ├─ Status: ${(action as any).status || 'unknown'}`)
        console.log(`   └─ Satoshis: ${(action as any).satoshis || 0}`)
        console.log('')
      }

      if (actions.totalActions && actions.totalActions > actions.actions.length) {
        console.log(`   Showing ${actions.actions.length} of ${actions.totalActions} transactions`)
        console.log(`   Use --limit and --offset to see more`)
      }
    }

    await walletManager.destroy()
  } catch (error) {
    console.error('❌ Error fetching history:', error instanceof Error ? error.message : error)
    await walletManager.destroy()
    process.exit(1)
  }
}
