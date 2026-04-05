export const ALLOWED_EMAIL = process.env.ALLOWED_EMAIL || 'xos.owner@gmail.com'

export const REPOS = [
  { id: 'CrypD', name: 'CrypD', description: 'BEP20 token + Next.js blockchain IDE', status: 'warning', branch: 'main', lastCommit: 'Apr 4, 2026', commits: 47, stars: 0, health: 65, deployments: 2, issues: 3, pullRequests: 1 },
  { id: 'CryptoGod', name: 'CryptoGod', description: 'Web3 dev dashboard - multi-chain token/NFT/contract deployer', status: 'online', branch: 'main', lastCommit: 'Mar 28, 2026', commits: 156, stars: 0, health: 92, deployments: 8, issues: 1, pullRequests: 0 },
  { id: 'X-Claw', name: 'X-Claw', description: 'Agentic AI executive assistant - ReAct loop, 30+ tools', status: 'warning', branch: 'main', lastCommit: 'Mar 23, 2026', commits: 89, stars: 0, health: 70, deployments: 3, issues: 5, pullRequests: 2 },
  { id: 'xmbot', name: 'xmbot', description: 'Crypto trading bot management platform', status: 'warning', branch: 'main', lastCommit: 'Mar 22, 2026', commits: 72, stars: 0, health: 75, deployments: 1, issues: 2, pullRequests: 0 },
  { id: 'IVAmini-V3', name: 'IVAmini-V3', description: 'Local reasoning engine - thinking-only AI', status: 'warning', branch: 'main', lastCommit: 'Jan 25, 2026', commits: 34, stars: 0, health: 60, deployments: 1, issues: 4, pullRequests: 0 },
  { id: 'w3-synthetic-assets', name: 'w3-synthetic-assets', description: 'Web3 synthetic asset tokenization dApp', status: 'online', branch: 'main', lastCommit: 'Feb 2, 2026', commits: 98, stars: 0, health: 88, deployments: 5, issues: 2, pullRequests: 1 },
  { id: 'Legal-AI', name: 'Legal-AI', description: 'AI-powered legal analysis app', status: 'warning', branch: 'main', lastCommit: 'Feb 17, 2026', commits: 41, stars: 0, health: 55, deployments: 1, issues: 3, pullRequests: 0 },
  { id: 'hire4sure', name: 'hire4sure', description: 'Marketing landing page - recruitment platform', status: 'pending', branch: 'main', lastCommit: 'Feb 28, 2026', commits: 12, stars: 0, health: 30, deployments: 0, issues: 0, pullRequests: 0 },
  { id: 'xcrow-website', name: 'xcrow-website', description: 'Digital escrow payment protection platform clone', status: 'pending', branch: 'main', lastCommit: 'Jan 22, 2026', commits: 8, stars: 0, health: 20, deployments: 0, issues: 0, pullRequests: 0 },
  { id: 'mdm', name: 'mdm', description: 'Navigator OS - Access Control Dashboard', status: 'online', branch: 'main', lastCommit: 'Apr 5, 2026', commits: 1, stars: 0, health: 95, deployments: 0, issues: 0, pullRequests: 0 },
  { id: 'paperclip', name: 'paperclip', description: 'Multi-agent orchestration platform (paperclipai)', status: 'online', branch: 'master', lastCommit: 'Apr 3, 2026', commits: 47144, stars: 47144, health: 98, deployments: 12, issues: 1740, pullRequests: 45 },
  { id: 'uig-llc', name: 'uig-llc', description: 'Placeholder - TBD', status: 'offline', branch: 'main', lastCommit: 'Mar 30, 2026', commits: 1, stars: 0, health: 0, deployments: 0, issues: 0, pullRequests: 0 },
] as const

export type RepoStatus = 'online' | 'offline' | 'warning' | 'pending'

export type AgentStatus = 'online' | 'offline' | 'warning' | 'pending'

export type Repo = typeof REPOS[number]

export type Agent = typeof AGENTS[number]

export const AGENTS = [
  { id: 'agent-xclaw', name: 'X-Claw', status: 'warning', cpu: 34, memory: 768, uptime: '0d 0h 0m', tasksCompleted: 0, lastHeartbeat: 'Not started' },
  { id: 'agent-ivamini', name: 'IVAmini-V3', status: 'warning', cpu: 12, memory: 256, uptime: '0d 0h 0m', tasksCompleted: 0, lastHeartbeat: 'Not started' },
  { id: 'agent-legal', name: 'Legal-AI', status: 'pending', cpu: 0, memory: 0, uptime: '0d 0h 0m', tasksCompleted: 0, lastHeartbeat: 'Not started' },
  { id: 'agent-paperclip', name: 'Paperclip Orchestrator', status: 'online', cpu: 45, memory: 1024, uptime: '0d 0h 0m', tasksCompleted: 0, lastHeartbeat: 'Ready' },
  { id: 'agent-xmbot', name: 'xmbot Trader', status: 'offline', cpu: 0, memory: 0, uptime: '0d 0h 0m', tasksCompleted: 0, lastHeartbeat: 'Not started' },
  { id: 'agent-cryptogod', name: 'CryptoGod Deployer', status: 'online', cpu: 8, memory: 128, uptime: '0d 0h 0m', tasksCompleted: 0, lastHeartbeat: 'Ready' },
] as const

export const SYSTEM_METRICS = {
  cpu: { current: 34, history: [28, 32, 35, 42, 38, 34, 31, 29, 34, 36, 33, 34] },
  memory: { current: 62, total: 16, used: 9.9, history: [55, 58, 60, 63, 61, 59, 62, 64, 62, 61, 63, 62] },
  disk: { current: 45, total: 500, used: 225, history: [40, 41, 42, 43, 43, 44, 44, 45, 45, 45, 45, 45] },
  network: { inbound: 1.2, outbound: 0.8, history: [0.9, 1.1, 1.0, 1.3, 1.2, 1.1, 1.2, 1.4, 1.2, 1.1, 1.2, 1.2] },
  uptime: '99.97%',
  responseTime: '42ms',
  activeConnections: 127,
  requestsPerMinute: 2847,
}
