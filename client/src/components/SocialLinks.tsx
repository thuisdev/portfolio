import { SITE } from "../config/site"

const links = [
  { href: SITE.github, label: "GitHub", icon: "devicon-github-original" },
  { href: SITE.x, label: "X", icon: "devicon-twitter-original" },
  { href: SITE.linkedin, label: "LinkedIn", icon: "devicon-linkedin-plain" },
]

type SocialLinksProps = {
  className?: string
}

const SocialLinks = ({ className = "" }: SocialLinksProps) => {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
            <i className={`${link.icon} text-text-muted hover:text-brand/50 transition-colors duration-300`}></i>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
