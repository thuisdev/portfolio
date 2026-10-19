interface Skill {
  icon?: string
  iconText?: string
  label: string
}

const skills: Skill[] = [
  // Web3 / Blockchain
  { icon: "devicon-solidity-plain", label: "Solidity" },
  { iconText: "⚒", label: "Foundry" },
  { iconText: "🪄", label: "Hardhat" },
  { icon: "devicon-ethereum-original", label: "Ethereum" },
  { iconText: "W", label: "wagmi" },
  { iconText: "V", label: "viem" },
  { iconText: "E", label: "ethers.js" },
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
            {skill.icon ? (
              <i
                className={`${skill.icon} text-text-strong text-[40px] md:text-[48px]
                  group-hover:text-brand transition-colors duration-300`}
              />
            ) : (
              <span className="text-text-strong text-[32px] md:text-[40px] font-mono font-bold leading-none
                group-hover:text-brand transition-colors duration-300">
                {skill.iconText}
              </span>
            )}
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
