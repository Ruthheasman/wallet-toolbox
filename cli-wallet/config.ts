import * as fs from 'fs'
import * as path from 'path'
import * as os from 'os'
import { PrivateKey } from '@bsv/sdk'

export interface WalletConfig {
  chain: 'main' | 'test'
  rootKeyHex: string
  identityKey: string
  walletPath: string
  taalApiKey?: string
}

export class ConfigManager {
  private configDir: string
  private configPath: string

  constructor() {
    this.configDir = path.join(os.homedir(), '.bsv-wallet')
    this.configPath = path.join(this.configDir, 'config.json')
  }

  /**
   * Ensure the configuration directory exists
   */
  ensureConfigDir(): void {
    if (!fs.existsSync(this.configDir)) {
      fs.mkdirSync(this.configDir, { recursive: true })
    }
  }

  /**
   * Check if wallet configuration exists
   */
  configExists(): boolean {
    return fs.existsSync(this.configPath)
  }

  /**
   * Load wallet configuration
   */
  loadConfig(): WalletConfig {
    if (!this.configExists()) {
      throw new Error('Wallet not initialized. Run "bsv-wallet init" first.')
    }

    const configData = fs.readFileSync(this.configPath, 'utf-8')
    return JSON.parse(configData)
  }

  /**
   * Save wallet configuration
   */
  saveConfig(config: WalletConfig): void {
    this.ensureConfigDir()
    fs.writeFileSync(this.configPath, JSON.stringify(config, null, 2))
    fs.chmodSync(this.configPath, 0o600) // Secure the config file
  }

  /**
   * Create a new wallet configuration
   */
  createConfig(chain: 'main' | 'test' = 'test', taalApiKey?: string): WalletConfig {
    const rootKey = PrivateKey.fromRandom()
    const identityKey = rootKey.toPublicKey().toString()
    const walletPath = path.join(this.configDir, `wallet-${chain}.db`)

    const config: WalletConfig = {
      chain,
      rootKeyHex: rootKey.toHex(),
      identityKey,
      walletPath,
      taalApiKey
    }

    this.saveConfig(config)
    return config
  }

  /**
   * Import wallet from private key
   */
  importConfig(
    privateKeyHex: string,
    chain: 'main' | 'test' = 'test',
    taalApiKey?: string
  ): WalletConfig {
    const rootKey = PrivateKey.fromHex(privateKeyHex)
    const identityKey = rootKey.toPublicKey().toString()
    const walletPath = path.join(this.configDir, `wallet-${chain}.db`)

    const config: WalletConfig = {
      chain,
      rootKeyHex: rootKey.toHex(),
      identityKey,
      walletPath,
      taalApiKey
    }

    this.saveConfig(config)
    return config
  }

  /**
   * Get wallet database path
   */
  getWalletPath(): string {
    const config = this.loadConfig()
    return config.walletPath
  }

  /**
   * Get configuration directory
   */
  getConfigDir(): string {
    return this.configDir
  }
}
