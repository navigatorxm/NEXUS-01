'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import {
  Wallet,
  Coins,
  FileCode2,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Copy,
  CheckCircle2,
  ExternalLink,
  Fuel,
  Layers,
  Send,
  ArrowLeftRight,
  Shield,
  Activity,
  Hexagon,
  Droplets,
  Lock,
  Zap,
  Rocket,
  CircleDollarSign,
} from 'lucide-react'

const wallets = [
  { name: 'Primary Wallet', address: '0x7a3B...9f2E', chain: 'Ethereum', balance: '$142,580' },
  { name: 'BSC Hot Wallet', address: '0x4c1D...a8F3', chain: 'BSC', balance: '$38,420' },
  { name: 'Polygon Ops', address: '0x9e2F...b7C1', chain: 'Polygon', balance: '$12,840' },
]

const chainBadges: Record<string, { color: string; bg: string }> = {
  Ethereum: { color: 'text-blue-400', bg: 'bg-blue-400/10' },
  BSC: { color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  Polygon: { color: 'text-violet-400', bg: 'bg-violet-400/10' },
  Base: { color: 'text-blue-300', bg: 'bg-blue-300/10' },
}

const tokenStats = {
  name: 'U-OS Token',
  symbol: 'UOS',
  supply: '100,000,000',
  holders: '12,847',
  price: '$0.0842',
  marketCap: '$8,420,000',
  change24h: +5.7,
  contracts: [
    { chain: 'Ethereum', address: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef12' },
    { chain: 'BSC', address: '0xabcdef1234567890abcdef1234567890abcdef34' },
    { chain: 'Polygon', address: '0x567890abcdef1234567890abcdef1234567890ab' },
    { chain: 'Base', address: '0xcdef1234567890abcdef1234567890abcdef5678' },
  ],
}

const smartContracts = [
  { name: 'UOS Token (ERC-20)', network: 'Ethereum', status: 'active' as const, interactions: 48320, address: '0x1a2b...ef12' },
  { name: 'UOS Staking V2', network: 'Ethereum', status: 'active' as const, interactions: 12840, address: '0x3f4a...c891' },
  { name: 'Bridge Relay', network: 'BSC', status: 'active' as const, interactions: 6420, address: '0x8b7c...d234' },
  { name: 'LP Manager', network: 'Polygon', status: 'active' as const, interactions: 3210, address: '0xe5f6...a789' },
  { name: 'NFT Minter V1', network: 'Base', status: 'paused' as const, interactions: 890, address: '0x2d3e...f012' },
  { name: 'Governance', network: 'Ethereum', status: 'active' as const, interactions: 2150, address: '0x9a8b...c345' },
]

const defiPositions = [
  { type: 'Staking', protocol: 'UOS Staking V2', amount: '$24,500', apy: '12.4%', icon: Lock },
  { type: 'Liquidity Pool', protocol: 'Uniswap V3 UOS/ETH', amount: '$18,200', apy: '28.6%', icon: Droplets },
  { type: 'Liquidity Pool', protocol: 'PancakeSwap UOS/BNB', amount: '$8,400', apy: '34.2%', icon: Droplets },
  { type: 'Yield Farm', protocol: 'Aave USDC Supply', amount: '$15,000', apy: '4.8%', icon: TrendingUp },
]

const gasTracker = [
  { chain: 'Ethereum', low: 12, standard: 18, fast: 24, unit: 'gwei' },
  { chain: 'BSC', low: 3, standard: 5, fast: 7, unit: 'gwei' },
  { chain: 'Polygon', low: 30, standard: 45, fast: 80, unit: 'gwei' },
  { chain: 'Base', low: 0.01, standard: 0.02, fast: 0.04, unit: 'gwei' },
]

const statusConfig = {
  active: { label: 'Active', class: 'text-emerald-400 bg-emerald-400/10' },
  paused: { label: 'Paused', class: 'text-amber-400 bg-amber-400/10' },
  deprecated: { label: 'Deprecated', class: 'text-red-400 bg-red-400/10' },
}

export default function Web3Page() {
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null)
  const [activeAction, setActiveAction] = useState<string | null>(null)

  const handleCopy = (address: string) => {
    navigator.clipboard.writeText(address)
    setCopiedAddress(address)
    setTimeout(() => setCopiedAddress(null), 2000)
  }

  const handleAction = (action: string) => {
    setActiveAction(action)
    setTimeout(() => setActiveAction(null), 1500)
  }

  const totalPortfolioValue = 193840
  const change24h = +3.2

  return (
    <div className="space-y-8">
      <Header
        title="Web3 Control Layer"
        description="Wallet management, token operations, and smart contract monitoring"
      />

      {/* Wallet Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Connected Wallets</p>
              <span className="text-2xl font-bold text-foreground">{wallets.length}</span>
              <p className="text-xs text-muted-foreground mt-1">Across {new Set(wallets.map(w => w.chain)).size} chains</p>
            </div>
            <div className="p-2.5 rounded-lg bg-primary/10">
              <Wallet className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>

        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Portfolio Value</p>
              <span className="text-2xl font-bold text-foreground">
                ${totalPortfolioValue.toLocaleString('en-US')}
              </span>
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight className="h-3 w-3 text-emerald-400" />
                <span className="text-xs text-emerald-400">+${(totalPortfolioValue * change24h / 100).toLocaleString('en-US')} today</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <CircleDollarSign className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">24h Change</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-emerald-400">+{change24h}%</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3 text-emerald-400" />
                <span className="text-xs text-emerald-400">Outperforming market</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <Activity className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Wallets List */}
      <div className="glass-card glow-border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <Wallet className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Connected Wallets</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {wallets.map((wallet) => {
            const badge = chainBadges[wallet.chain]
            return (
              <div
                key={wallet.address}
                className="p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-foreground">{wallet.name}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${badge?.bg} ${badge?.color}`}>
                    {wallet.chain}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <code className="text-xs text-muted-foreground font-mono bg-secondary/50 px-2 py-1 rounded">
                    {wallet.address}
                  </code>
                  <button
                    onClick={() => handleCopy(wallet.address)}
                    className="p-1 hover:bg-secondary/50 rounded transition-colors"
                  >
                    {copiedAddress === wallet.address ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                    )}
                  </button>
                </div>
                <p className="text-lg font-bold text-foreground">{wallet.balance}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Token Management + Chain Contracts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* U-OS Token Stats */}
        <div className="lg:col-span-2 glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-6">
            <Hexagon className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">U-OS Token</h2>
            <span className="text-xs font-mono text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded">
              ${tokenStats.symbol}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-3 bg-secondary/30 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Total Supply</p>
              <p className="text-sm font-bold text-foreground">{tokenStats.supply}</p>
            </div>
            <div className="p-3 bg-secondary/30 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Holders</p>
              <p className="text-sm font-bold text-foreground">{tokenStats.holders}</p>
            </div>
            <div className="p-3 bg-secondary/30 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Price</p>
              <div className="flex items-center gap-1">
                <p className="text-sm font-bold text-foreground">{tokenStats.price}</p>
                <span className="text-xs text-emerald-400">+{tokenStats.change24h}%</span>
              </div>
            </div>
            <div className="p-3 bg-secondary/30 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Market Cap</p>
              <p className="text-sm font-bold text-foreground">{tokenStats.marketCap}</p>
            </div>
          </div>

          {/* Contract Addresses */}
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-3">Contract Addresses</p>
            <div className="space-y-2">
              {tokenStats.contracts.map((contract) => {
                const badge = chainBadges[contract.chain]
                const truncated = `${contract.address.slice(0, 6)}...${contract.address.slice(-4)}`
                return (
                  <div
                    key={contract.chain}
                    className="flex items-center gap-3 p-2.5 bg-secondary/20 rounded-lg hover:bg-secondary/40 transition-colors duration-150"
                  >
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full min-w-[80px] text-center ${badge?.bg} ${badge?.color}`}>
                      {contract.chain}
                    </span>
                    <code className="flex-1 text-xs font-mono text-muted-foreground">
                      {truncated}
                    </code>
                    <button
                      onClick={() => handleCopy(contract.address)}
                      className="p-1.5 hover:bg-secondary/50 rounded transition-colors"
                      title="Copy address"
                    >
                      {copiedAddress === contract.address ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                      )}
                    </button>
                    <button className="p-1.5 hover:bg-secondary/50 rounded transition-colors" title="View on explorer">
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Gas Tracker */}
        <div className="glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Fuel className="h-5 w-5 text-amber-400" />
            <h2 className="text-lg font-semibold text-foreground">Gas Tracker</h2>
          </div>
          <div className="space-y-4">
            {gasTracker.map((gas) => {
              const badge = chainBadges[gas.chain]
              return (
                <div
                  key={gas.chain}
                  className="p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors duration-200"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${badge?.bg} ${badge?.color}`}>
                      {gas.chain}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center">
                      <p className="text-[10px] text-muted-foreground uppercase mb-0.5">Slow</p>
                      <p className="text-sm font-bold text-emerald-400">{gas.low}</p>
                      <p className="text-[10px] text-muted-foreground">{gas.unit}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-muted-foreground uppercase mb-0.5">Standard</p>
                      <p className="text-sm font-bold text-amber-400">{gas.standard}</p>
                      <p className="text-[10px] text-muted-foreground">{gas.unit}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-muted-foreground uppercase mb-0.5">Fast</p>
                      <p className="text-sm font-bold text-red-400">{gas.fast}</p>
                      <p className="text-[10px] text-muted-foreground">{gas.unit}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Smart Contract Status */}
      <div className="glass-card glow-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCode2 className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Smart Contract Status</h2>
          </div>
          <span className="text-xs text-muted-foreground bg-secondary/50 px-2.5 py-1 rounded-full">
            {smartContracts.filter(c => c.status === 'active').length} active
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-muted-foreground uppercase tracking-wider border-b border-border/50">
                <th className="text-left py-3 px-5 font-medium">Contract</th>
                <th className="text-left py-3 px-5 font-medium">Network</th>
                <th className="text-center py-3 px-5 font-medium">Status</th>
                <th className="text-right py-3 px-5 font-medium">Interactions</th>
                <th className="text-right py-3 px-5 font-medium">Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {smartContracts.map((contract) => {
                const status = statusConfig[contract.status]
                const badge = chainBadges[contract.network]
                return (
                  <tr
                    key={contract.name}
                    className="hover:bg-secondary/30 transition-colors duration-150"
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2">
                        <FileCode2 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">{contract.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badge?.bg} ${badge?.color}`}>
                        {contract.network}
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex justify-center">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.class}`}>
                          {status.label}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-sm text-foreground text-right font-mono">
                      {contract.interactions.toLocaleString('en-US')}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-end gap-2">
                        <code className="text-xs text-muted-foreground font-mono">{contract.address}</code>
                        <button
                          onClick={() => handleCopy(contract.address)}
                          className="p-1 hover:bg-secondary/50 rounded transition-colors"
                        >
                          {copiedAddress === contract.address ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* DeFi Positions + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* DeFi Position Tracker */}
        <div className="glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Layers className="h-5 w-5 text-violet-400" />
            <h2 className="text-lg font-semibold text-foreground">DeFi Positions</h2>
          </div>
          <div className="space-y-3">
            {defiPositions.map((position, i) => {
              const PositionIcon = position.icon
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-primary/20 transition-all duration-200"
                >
                  <div className="p-2 rounded-lg bg-violet-500/10">
                    <PositionIcon className="h-4 w-4 text-violet-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{position.protocol}</p>
                    <p className="text-xs text-muted-foreground">{position.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-foreground">{position.amount}</p>
                    <p className="text-xs text-emerald-400">{position.apy} APY</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Value Locked</span>
            <span className="text-lg font-bold text-foreground">$66,100</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Zap className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => handleAction('deploy')}
              className="w-full flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-primary/40 hover:bg-secondary/50 transition-all duration-200 group"
            >
              <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Rocket className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Deploy Contract</p>
                <p className="text-xs text-muted-foreground">Deploy a new smart contract to any chain</p>
              </div>
              {activeAction === 'deploy' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </button>

            <button
              onClick={() => handleAction('mint')}
              className="w-full flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-emerald-500/40 hover:bg-secondary/50 transition-all duration-200 group"
            >
              <div className="p-2.5 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors">
                <Coins className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Mint Tokens</p>
                <p className="text-xs text-muted-foreground">Mint new UOS tokens to specified address</p>
              </div>
              {activeAction === 'mint' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-emerald-400 transition-colors" />
              )}
            </button>

            <button
              onClick={() => handleAction('bridge')}
              className="w-full flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-violet-500/40 hover:bg-secondary/50 transition-all duration-200 group"
            >
              <div className="p-2.5 rounded-lg bg-violet-500/10 group-hover:bg-violet-500/20 transition-colors">
                <ArrowLeftRight className="h-5 w-5 text-violet-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Bridge Assets</p>
                <p className="text-xs text-muted-foreground">Transfer tokens across supported chains</p>
              </div>
              {activeAction === 'bridge' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-violet-400 transition-colors" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
