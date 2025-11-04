import { PrivateKey, KeyDeriver } from '@bsv/sdk'
import { Wallet, Setup, Services, Monitor, WalletStorageManager, StorageKnex } from '../src/index.all'
import { ConfigManager, WalletConfig } from './config'
import { Knex } from 'knex'

export interface WalletInstance {
  wallet: Wallet
  keyDeriver: KeyDeriver
  storage: WalletStorageManager
  services: Services
  monitor: Monitor
  config: WalletConfig
  activeStorage: StorageKnex
  knex: Knex
}

export class WalletManager {
  private configManager: ConfigManager
  private walletInstance?: WalletInstance

  constructor() {
    this.configManager = new ConfigManager()
  }

  /**
   * Initialize and load the wallet
   */
  async loadWallet(): Promise<WalletInstance> {
    if (this.walletInstance) {
      return this.walletInstance
    }

    const config = this.configManager.loadConfig()
    const rootKey = PrivateKey.fromHex(config.rootKeyHex)
    const keyDeriver = new KeyDeriver(rootKey)

    // Create SQLite-based storage
    const knex = Setup.createSQLiteKnex(config.walletPath)

    // Create services
    const serviceOptions = Services.createDefaultOptions(config.chain)
    if (config.taalApiKey) {
      serviceOptions.taalApiKey = config.taalApiKey
    }
    const services = new Services(serviceOptions)

    // Create storage manager
    const storage = new WalletStorageManager(keyDeriver.identityKey)

    // Create Knex-based storage
    const activeStorage = new StorageKnex({
      chain: config.chain,
      knex: knex,
      commissionSatoshis: 0,
      commissionPubKeyHex: undefined,
      feeModel: { model: 'sat/kb', value: 1 }
    })

    await activeStorage.migrate(`wallet-${config.chain}`, keyDeriver.identityKey)
    await activeStorage.makeAvailable()
    await storage.addWalletStorageProvider(activeStorage)
    await storage.makeAvailable()

    // Find or insert user
    await activeStorage.findOrInsertUser(keyDeriver.identityKey)

    // Create monitor
    const monitorOptions = Monitor.createDefaultWalletMonitorOptions(
      config.chain,
      storage,
      services
    )
    const monitor = new Monitor(monitorOptions)
    monitor.addDefaultTasks()

    // Create wallet
    const wallet = new Wallet({
      chain: config.chain,
      keyDeriver,
      storage,
      services,
      monitor
    })

    this.walletInstance = {
      wallet,
      keyDeriver,
      storage,
      services,
      monitor,
      config,
      activeStorage,
      knex
    }

    return this.walletInstance
  }

  /**
   * Get the wallet instance (must be loaded first)
   */
  getWallet(): WalletInstance {
    if (!this.walletInstance) {
      throw new Error('Wallet not loaded. Call loadWallet() first.')
    }
    return this.walletInstance
  }

  /**
   * Destroy wallet and cleanup resources
   */
  async destroy(): Promise<void> {
    if (this.walletInstance) {
      await this.walletInstance.wallet.destroy()
      await this.walletInstance.knex.destroy()
      this.walletInstance = undefined
    }
  }

  /**
   * Check if wallet is initialized
   */
  isInitialized(): boolean {
    return this.configManager.configExists()
  }

  /**
   * Get configuration manager
   */
  getConfigManager(): ConfigManager {
    return this.configManager
  }
}
