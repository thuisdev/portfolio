import { SITE } from "../config/site"

type DownloadCvProps = {
  className?: string
}

const DownloadCv = ({ className = "" }: DownloadCvProps) => {
  return (
    <a
      href={SITE.cv}
      download
      target="_blank"
      rel="noopener"
      className={`inline-block text-[13px] sm:text-[16px] text-brand/50 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-brand/50 font-medium transition-all duration-300 hover:border-brand hover:bg-brand/5 ${className}`}
    >
      Download CV
    </a>
  )
}

export default DownloadCv
