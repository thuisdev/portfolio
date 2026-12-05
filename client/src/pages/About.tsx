import BlockchainBackground from "../components/BlockchainBackground"
import { SITE } from "../config/site"

const About = () => {
  return (
    <>
      <section id="aboutMe" className="flex items-center justify-center w-full py-16 md:py-20 lg:py-32 px-5 min-h-[calc(100vh-64px)]">

        <BlockchainBackground />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10">
          <div className="w-full md:max-w-225 md:mx-auto lg:max-w-300">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

              {/* Left */}
              <div className="text-left">
                <span className="text-[14px] text-text-muted tracking-[2px]">About me</span>
                <h2 className="font-display text-[48px] lg:text-[64px] font-bold leading-tight mt-4">
                  From Bar<br />
                  <span className="text-brand/50">to Blockchain.</span>
                </h2>
              </div>

              {/* Right */}
              <div className="text-left space-y-6">
                <p className="text-[16px] lg:text-[18px] leading-relaxed">
                  I'm {SITE.name}, a Smart Contract and dApp developer based in Austria. I started coding in 2025, went through Metana's Full Stack Web3 Bootcamp, and now I specialize in EVM development and tokenomics.
                </p>
                <br />
                <p className="text-[16px] lg:text-[18px] leading-relaxed">
                  Before writing Solidity, I spent years managing high-pressure environments as a bar manager — and I brought the same instincts into Web3: stay calm, execute fast, put the user first. As Crypto Integration Manager at One Finance (Malta), I designed the tokenomics and launch strategy for a crypto banking product — covering token supply, vesting schedules, emissions, utility, and chain selection.
                </p>
                <br />
                <p className="text-[16px] lg:text-[18px] leading-relaxed">
                  My flagship project is nexum, a freelance marketplace with milestone escrow: clients fund each milestone up front and freelancers are paid on approval, with a dispute flow and an arbiter dashboard. The MVP is live; the Solidity escrow contract that will replace the backend escrow 1:1 is in development. I'm currently deepening my expertise in smart contract security, DeFi protocols (Uniswap, Aave, Curve), and account abstraction (ERC-4337).
                </p>
                <br />
                <p className="text-[16px] leading-relaxed lg:text-[18px]">
                  I'm looking for a remote Web3 role in smart contract development, dApp engineering, or DeFi. If you're building something on-chain, let's talk.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
