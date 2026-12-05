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
    title: "Autocompounding ERC-4626 Vault – Staking Yield System",
    cardTitle: "ERC-4626 Vault",
    cardSubtitle: "Staking Yield System",
    summary: "Same design as Frax's frxETH/sfrxETH: deposit NXM, receive wNXM 1:1, stake it in an ERC-4626 vault for yield-bearing aNXM shares.",
    bullets: [
      "Five contracts incl. Synthetix-style staking; harvests are re-staked and streamed into the vault over 7 days to stop just-in-time deposits.",
      "totalAssets() uses internal accounting instead of balanceOf, which blocks the ERC-4626 donation/inflation attack.",
      "Foundry unit, integration and invariant tests; all contracts deployed and verified on Sepolia.",
    ],
    tags: ["Solidity", "Foundry", "ERC-4626", "solmate"],
    badge: "Ethereum Sepolia",
    github: "https://github.com/thuisdev/DeFi-System",
    terminal: [
      ["forge test", "passed"],
      ["totalAssets()", "internal accounting"],
      ["Sepolia", "✓ verified"],
    ],
  },
  {
    title: "nexum – Freelance Marketplace with Milestone Escrow",
    cardTitle: "nexum",
    cardSubtitle: "Milestone Escrow",
    summary: "Clients fund work in milestones and freelancers are paid on approval.",
    bullets: [
      "Dispute flow with an arbiter dashboard that splits locked funds; role-based access for client, freelancer, arbiter and admin.",
      "Unit, integration and Playwright E2E tests in GitHub Actions CI.",
      "Escrow state machine modelled so the Solidity escrow contract can replace it 1:1 (in development).",
    ],
    tags: ["React", "Tailwind", "Node.js", "Express", "Prisma", "PostgreSQL", "Solidity", "Foundry", "wagmi", "viem"],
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
    title: "Participation DAO – Governance with Earned Voting Power",
    cardTitle: "Participation DAO",
    cardSubtitle: "Earned Voting Power",
    summary: "Non-transferable ERC20Votes token earned through participation, capped per user and epoch against whales.",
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
    title: "Onchain Game Economy – Upgradeable ERC-1155 Crafting System",
    cardTitle: "Onchain Game Economy",
    cardSubtitle: "ERC-1155 Crafting",
    summary: "Players buy in-game currency with ETH, spend it on materials and craft unique items that burn the recipe.",
    bullets: [
      "UUPS proxy upgraded live on Sepolia from V1 to V2 with all balances, recipes and prices preserved.",
      "Role-based access control, pausable flows, reentrancy protection; 8 Foundry tests.",
    ],
    tags: ["Solidity", "ERC-1155", "UUPS", "Foundry"],
    badge: "Ethereum Sepolia",
    github: "https://github.com/thuisdev/onchain-game-economy",
    terminal: [
      ["forge test", "8 passed"],
      ["upgrade", "UUPS V1 → V2"],
      ["Sepolia", "✓ upgraded"],
    ],
  },
  {
    title: "Layer 2 Deployments – ZKsync, Starknet & LayerZero",
    cardTitle: "Layer 2 Deployments",
    cardSubtitle: "ZKsync & Starknet",
    summary: "The same skills on three different stacks.",
    bullets: [
      "ERC-20 deployed and verified on ZKsync Era Sepolia; Cairo contract and own account contract on Starknet Sepolia.",
      "LayerZero V2 OApp on OP Sepolia and Arbitrum Sepolia, with a live message traced to the destination chain.",
      "20 tests across Foundry and Starknet Foundry.",
    ],
    tags: ["ZKsync", "Starknet", "Cairo", "LayerZero V2"],
    badge: "Testnets",
    github: "https://github.com/thuisdev/l2-deployments",
    terminal: [
      ["tests", "20 passed"],
      ["stacks", "ZKsync · Starknet · LZ"],
      ["testnets", "✓ deployed"],
    ],
  },
  {
    title: "Time-Locked Wallet – Reentrancy-Safe ETH Vesting",
    cardTitle: "Time-Locked Wallet",
    cardSubtitle: "ETH Vesting",
    summary: "Lock ETH for a beneficiary until an unlock time, with batch claims and a 0.5% protocol fee.",
    bullets: [
      "Checks-effects-interactions plus ReentrancyGuard; storage packing from 5 to 3 slots.",
      "12 Foundry tests, including an attacker contract for 4 reentrancy paths and 4 fuzz tests.",
    ],
    tags: ["Solidity", "Foundry", "Security"],
    badge: "ETH vesting",
    github: "https://github.com/thuisdev/time-locked-wallet",
    terminal: [
      ["forge test", "12 passed"],
      ["reentrancy", "4 paths blocked"],
      ["fuzz", "4 tests"],
    ],
  },
]
