import { useEffect, useState } from "react"
import type { Project } from "../data/projects"

type ProjectCardProps = {
  project: Project
}

const TerminalPanel = ({ lines }: { lines: [string, string][] }) => {
  return (
    <div className="flex h-full w-full flex-col bg-black p-4 text-left font-mono text-[12px] leading-relaxed md:text-[13px]">
      <div className="mb-3 flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
      </div>
      {lines.map(([label, value]) => (
        <p key={label} className="text-text-muted">
          <span className="text-text-strong">{label}</span>
          <span className="text-white/35"> → </span>
          <span className="text-text-body">{value}</span>
        </p>
      ))}
    </div>
  )
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null)

  useEffect(() => {
    if (!project.image) {
      setImageSrc(null)
      return
    }

    let active = true
    const img = new Image()
    img.onload = () => {
      if (active) setImageSrc(project.image ?? null)
    }
    img.onerror = () => {
      if (active) setImageSrc(null)
    }
    img.src = project.image

    return () => {
      active = false
    }
  }, [project.image])

  return (
    <article className="group flex h-full flex-col border border-white bg-white/[0.02] p-4 transition-shadow duration-300 hover:shadow-[4px_4px_0_0_white] md:p-5">
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-left"
      >
        <div className="h-[168px] overflow-hidden border border-white bg-black md:h-[188px]">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          ) : (
            <TerminalPanel lines={project.terminal} />
          )}
        </div>

        <h3 className="mt-4 font-display text-[22px] font-semibold leading-tight text-text-strong md:text-[24px]">
          {project.title}
        </h3>
        <p className="mt-3 w-fit border border-border-default px-2 py-1 font-mono text-[10px] tracking-widest text-text-muted uppercase md:text-[11px]">
          {project.badge}
        </p>
        <p className="mt-3 text-[14px] leading-relaxed text-text-muted">{project.summary}</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13px] leading-snug text-text-body">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </a>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li key={tag} className="border border-white/25 px-2 py-0.5 font-mono text-[11px] text-text-strong/80">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full border border-white px-4 py-2 text-[14px] text-text-strong transition-colors duration-300 hover:bg-white hover:text-black"
        >
          GitHub
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-white px-4 py-2 text-[14px] font-medium text-black transition-colors duration-300 hover:bg-white/90"
          >
            Live demo
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
