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
      className={`inline-block text-[13px] sm:text-[16px] text-text-strong px-4 py-1.5 sm:py-2 rounded-full border border-white bg-transparent font-medium transition-all duration-300 hover:bg-white hover:text-black ${className}`}
    >
      Download CV
    </a>
  )
}

export default DownloadCv
