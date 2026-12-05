import { useEffect, useState } from "react"

interface ProjectCardProps {
    projectImgSrc?: string
    projectDemoLink: string
    projectTitle: string
    projectTitle2: string
    projectPrvText: string
    projectTech: string[]
    projectGithubUrl: string
    terminal?: [string, string][]
}

const ProjectCard = ({ projectGithubUrl, projectPrvText, projectTitle, projectTitle2, projectImgSrc, projectTech, projectDemoLink, terminal }: ProjectCardProps) => {
    const [showImage, setShowImage] = useState(Boolean(projectImgSrc))

    useEffect(() => {
        setShowImage(Boolean(projectImgSrc))
    }, [projectImgSrc])

    return (
        <article className="group flex flex-col mx-auto pl-4 pr-4 pt-4 pb-5 md:pr-5 md:pl-5 md:pt-5 md:pb-6 w-full max-w-[360px] md:max-w-[368px] md:w-[368px] h-[500px] md:h-[508px] bg-white/[0.02] border border-white
                        transition-shadow duration-300
                        hover:shadow-[4px_4px_0_0_white]
                        has-[.preview:hover]:shadow-none">

            <a
                href={projectDemoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={projectDemoLink === projectGithubUrl ? projectTitle : `${projectTitle} live demo`}
                className="preview block h-[200px] w-[200px] bg-black border border-white overflow-hidden cursor-pointer
                            transition-shadow duration-300
                            hover:shadow-[4px_4px_0_0_white] mr-5">

                {showImage && projectImgSrc ? (
                    <img
                        src={projectImgSrc}
                        alt=""
                        aria-hidden="true"
                        onError={() => setShowImage(false)}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col justify-center gap-1 bg-black p-3 text-left font-mono text-[11px] leading-relaxed">
                        {terminal?.map(([label, value]) => (
                            <p key={label} className="text-text-muted">
                                <span className="text-text-strong">{label}</span>
                                <span className="text-white/35"> → </span>
                                {value}
                            </p>
                        ))}
                    </div>
                )}
            </a>
            <h3 className="font-display text-[24px] font-semibold text-text-strong  mt-4 mb-4
                            transition-transform duration-300
                            group-hover:translate-y-0.5 line-clamp-2">
                {projectTitle}<br />{projectTitle2}
            </h3>
            <p className="text-[14px] text-text-muted mb-3 line-clamp-3 ">{projectPrvText}</p>

            {/* Hover */}
            <div className="opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-300 mt-auto">
                <p className="text-[14px] text-text-muted [@media(hover:none)]:opacity-100">Made with</p>
                <ul className="text-[12px] text-black bg-white mb-4 flex gap-1 px-2 py-[2px] w-fit max-w-full line-clamp-1 [@media(hover:none)]:opacity-100">
                    {projectTech.map((tech, index) => (
                        <li key={tech}>
                            {tech}{index < projectTech.length - 1 ? ',' : ''}
                        </li>
                    ))}
                </ul>
                <a className="font-display text-text-strong text-[16px] [@media(hover:none)]:opacity-100" href={projectGithubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
        </article>
    )
}

export default ProjectCard
