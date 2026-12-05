import { Link } from "react-router-dom"
import { SITE } from "../config/site"

const Footer = () => {
  return (
    <footer className="flex w-full justify-center items-center gap-6 h-[64px] border-t border-border-default">
      <p className="font-mono text-[14px] text-text-muted tracking-[2px]">
        © 2026 {SITE.name}
      </p>
      <Link
        to="/login"
        className="font-mono text-[11px] tracking-[2px] text-white/25 hover:text-white/50 transition-colors duration-300"
      >
        Admin
      </Link>
    </footer>
  )
}

export default Footer
