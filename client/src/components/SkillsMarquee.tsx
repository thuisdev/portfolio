interface Skill {
  icon?: string       // devicon class
  imgSrc?: string     // external image URL
  iconText?: string   // text badge fallback
  label: string
}

const skills: Skill[] = [
  // Web3 / Blockchain
  { icon: "devicon-solidity-plain", label: "Solidity" },
  { imgSrc: "/icons/hardhat.svg", label: "Hardhat" },
  { iconText: "FRY", label: "Foundry" },
  { icon: "devicon-ethereum-original", label: "Ethereum" },
  { iconText: "WGM", label: "wagmi" },
  { iconText: "VEM", label: "viem" },
  { iconText: "ETH", label: "ethers.js" },
  // Frontend
  { icon: "devicon-react-original", label: "React" },
  { icon: "devicon-typescript-plain", label: "TypeScript" },
  { icon: "devicon-javascript-plain", label: "JavaScript" },
  { icon: "devicon-tailwindcss-plain", label: "Tailwind" },
  { icon: "devicon-html5-plain", label: "HTML5" },
  { icon: "devicon-css3-plain", label: "CSS3" },
  // Backend & DB
  { icon: "devicon-nodejs-plain", label: "Node.js" },
  { icon: "devicon-express-original", label: "Express" },
  { icon: "devicon-postgresql-plain", label: "PostgreSQL" },
  // Tools
  { icon: "devicon-git-plain", label: "Git" },
  { icon: "devicon-figma-plain", label: "Figma" },
]

const SkillsMarquee = () => {
  const items = [...skills, ...skills]

  return (
    <div className="relative w-full overflow-hidden">
      {/* Left fade */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {items.map((skill, index) => (
          <div
            key={index}
            className="group flex flex-col items-center justify-center gap-3 mx-8 cursor-default select-none"
          >
            <div aria-hidden="true">
              {skill.icon ? (
                <i
                  className={`${skill.icon} text-text-strong text-[40px] md:text-[48px]
                    group-hover:text-brand transition-colors duration-300`}
                />
              ) : skill.imgSrc ? (
                <span
                  className="block w-[40px] h-[40px] md:w-[48px] md:h-[48px] bg-text-strong group-hover:bg-brand transition-colors duration-300"
                  style={{
                    WebkitMask: `url(${skill.imgSrc}) center / contain no-repeat`,
                    mask: `url(${skill.imgSrc}) center / contain no-repeat`,
                  }}
                />
              ) : (
                <div className="flex items-center justify-center w-[40px] h-[40px] md:w-[48px] md:h-[48px]
                  border border-text-muted/40 rounded
                  text-text-strong text-[11px] md:text-[12px] font-mono font-bold tracking-widest
                  group-hover:text-brand group-hover:border-brand transition-colors duration-300">
                  {skill.iconText}
                </div>
              )}
            </div>
            <span className="text-text-muted text-[12px] tracking-wider uppercase
              group-hover:text-brand transition-colors duration-300">
              {skill.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SkillsMarquee
