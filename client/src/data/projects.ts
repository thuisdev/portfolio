export type Project = {
  title: string
  cardTitle: string
  cardSubtitle: string
  summary: string
  bullets: string[]
  tags: string[]
  badge: string
  github: string
  demo?: string
  image?: string
  terminal: [string, string][]
}

export const projects: Project[] = [
  {
    title: "nexum – Freelance Marketplace with Milestone Escrow",
    cardTitle: "nexum",
    cardSubtitle: "Freelance Marketplace",
    summary: "Freelance marketplace where clients fund milestones up front and freelancers get paid once the work is approved. MVP is live, escrow smart contract is in progress.",
    bullets: [
      "Dispute flow with an arbiter dashboard that splits locked funds; role-based access for client, freelancer, arbiter and admin.",
      "Unit, integration and Playwright E2E tests in GitHub Actions CI.",
      "Escrow state machine modelled so the Solidity escrow contract can replace it 1:1 (in development).",
    ],
    tags: ["Solidity", "Foundry", "React", "wagmi", "viem", "TypeScript"],
    badge: "MVP live, contract in development",
    github: "https://github.com/thuisdev/nexum",
    demo: "https://nexum-gamma.vercel.app",
    image: "/projects/nexum.jpg",
    terminal: [
      ["status", "MVP live"],
      ["escrow", "contract in development"],
      ["ci", "unit · e2e"],
    ],
  },
  {
    title: "Participation DAO – On-Chain Governance",
    cardTitle: "Participation DAO",
    cardSubtitle: "DAO Governance",
    summary: "A DAO where you earn voting power by participating instead of buying it. Ran a full proposal from vote to treasury payout on Sepolia.",
    bullets: [
      "OpenZeppelin Governor + TimelockController; the timelock owns the treasury and all admin roles.",
      "Full proposal lifecycle executed on Sepolia: delegate, propose, vote, queue and execute an ETH grant.",
      "21 Foundry tests including the full governance workflow and a fuzz test.",
    ],
    tags: ["Solidity", "Foundry", "OpenZeppelin Governor"],
    badge: "Ethereum Sepolia",
    github: "https://github.com/thuisdev/participation-dao",
    terminal: [
      ["forge test", "21 passed"],
      ["Sepolia", "✓ verified"],
      ["lifecycle", "propose · execute"],
    ],
  },
  {
    title: "DeFi System – ERC-4626 Yield Vault",
    cardTitle: "DeFi System",
    cardSubtitle: "ERC-4626 Vault",
    summary: "Deposit, wrap and stake tokens into an ERC-4626 vault that compounds staking rewards automatically.",
    bullets: [
      "Five contracts incl. Synthetix-style staking; harvests are re-staked and streamed into the vault over 7 days to stop just-in-time deposits.",
      "totalAssets() uses internal accounting instead of balanceOf, which blocks the ERC-4626 donation/inflation attack.",
      "Foundry unit, integration and invariant tests; all contracts deployed and verified on Sepolia.",
    ],
    tags: ["Solidity", "Foundry", "solmate"],
    badge: "Ethereum Sepolia",
    github: "https://github.com/thuisdev/DeFi-System",
    terminal: [
      ["forge test", "passed"],
      ["totalAssets()", "internal accounting"],
      ["Sepolia", "✓ verified"],
    ],
  },
  {
    title: "On-Chain Game Economy – Upgradeable ERC-1155",
    cardTitle: "On-Chain Game Economy",
    cardSubtitle: "Upgradeable ERC-1155",
    summary: "Buy currency, collect materials, craft items – all on-chain. Upgraded live on Sepolia from V1 to V2 without losing any state.",
    bullets: [
      "UUPS proxy upgraded live on Sepolia from V1 to V2 with all balances, recipes and prices preserved.",
      "Role-based access control, pausable flows, reentrancy protection; 8 Foundry tests.",
    ],
    tags: ["Solidity", "Foundry", "ERC-1155", "UUPS"],
    badge: "Ethereum Sepolia",
    github: "https://github.com/thuisdev/onchain-game-economy",
    terminal: [
      ["forge test", "8 passed"],
      ["upgrade", "UUPS V1 → V2"],
      ["Sepolia", "✓ upgraded"],
    ],
  },
  {
    title: "Layer 2 Deployments – zkSync · Starknet · LayerZero",
    cardTitle: "Layer 2 Deployments",
    cardSubtitle: "zkSync · Starknet · LayerZero",
    summary: "Three contracts deployed and verified on public testnets: an ERC-20 on zkSync Era, a Cairo storage contract on Starknet with my own account contract, and a LayerZero V2 OApp sending cross-chain messages between OP Sepolia and Arbitrum Sepolia.",
    bullets: [
      "ERC-20 deployed and verified on ZKsync Era Sepolia; Cairo contract and own account contract on Starknet Sepolia.",
      "LayerZero V2 OApp on OP Sepolia and Arbitrum Sepolia, with a live message traced to the destination chain.",
      "20 tests across Foundry and Starknet Foundry.",
    ],
    tags: ["Solidity", "Cairo", "Foundry", "Starknet Foundry", "LayerZero V2"],
    badge: "Testnets",
    github: "https://github.com/thuisdev/l2-deployments",
    terminal: [
      ["tests", "20 passed"],
      ["stacks", "ZKsync · Starknet · LZ"],
      ["testnets", "✓ deployed"],
    ],
  },
  {
    title: "Time-Locked Wallet – Security-Focused Contract",
    cardTitle: "Time-Locked Wallet",
    cardSubtitle: "Security-Focused Contract",
    summary: "Lock ETH for a beneficiary until a future unlock time, with batch claims, a depositor grace-period reclaim and a 0.5% protocol fee. Covered by unit and fuzz tests, including a test that proves reentrancy is blocked.",
    bullets: [
      "Checks-effects-interactions plus ReentrancyGuard; storage packing from 5 to 3 slots.",
      "12 Foundry tests, including an attacker contract for 4 reentrancy paths and 4 fuzz tests.",
    ],
    tags: ["Solidity", "Foundry", "Fuzz Testing"],
    badge: "ETH vesting",
    github: "https://github.com/thuisdev/time-locked-wallet",
    terminal: [
      ["forge test", "12 passed"],
      ["reentrancy", "4 paths blocked"],
      ["fuzz", "4 tests"],
    ],
  },
]
